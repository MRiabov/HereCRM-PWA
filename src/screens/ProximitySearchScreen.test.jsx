import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ProximitySearchScreen from './ProximitySearchScreen';
import { api } from '../services/api';
import { BrowserRouter } from 'react-router-dom';

// Mock dependencies
vi.mock('../services/api');

// Mock AddressAutocomplete to allow triggering onSelect
vi.mock('../components/AddressAutocomplete', () => {
    return {
        default: ({ onSelect }) => (
            <div data-testid="address-autocomplete-wrapper">
                <button
                    data-testid="mock-autocomplete-select"
                    onClick={() => onSelect({ lat: 53.3498, lon: -6.2603 })} // Dublin coordinates
                >
                    Select Location
                </button>
            </div>
        )
    }
});


describe('ProximitySearchScreen', () => {
  const mockJobs = [
    { id: 1, description: 'Job 1', latitude: 53.3500, longitude: -6.2600, customer: { name: 'Cust 1' }, scheduled_at: new Date().toISOString(), value: 100 }, // Very close
    { id: 2, description: 'Job 2', latitude: 53.4000, longitude: -6.3000, customer: { name: 'Cust 2' }, scheduled_at: new Date().toISOString(), value: 200 }, // Further away
    { id: 3, description: 'Job 3', latitude: null, longitude: null, customer: { name: 'Cust 3' } }, // No location
  ];

  const mockCustomers = [
    { id: 1, name: 'Customer 1', latitude: 53.3500, longitude: -6.2600, street: 'Street 1' },
    { id: 2, name: 'Customer 2', latitude: 53.4000, longitude: -6.3000, street: 'Street 2' },
    { id: 3, name: 'Customer 3', latitude: null, longitude: null },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    api.listJobs.mockResolvedValue({ jobs: mockJobs });
    api.listCustomers.mockResolvedValue(mockCustomers);
  });

  it('renders correctly and fetches data', async () => {
    render(
      <BrowserRouter>
        <ProximitySearchScreen />
      </BrowserRouter>
    );

    // Initial state: shows first 5 items if no location selected, OR shows 0 if we changed logic to require location?
    // In my implementation: `if (!userLocation) return data.slice(0, 5);`
    // So it should show some items initially but without distance info.

    await waitFor(() => {
        expect(api.listJobs).toHaveBeenCalledWith({ limit: 50 });
        expect(api.listCustomers).toHaveBeenCalledWith({ limit: 50 });
    });

    // Should show jobs/customers (unfiltered/unsorted initially or first 5)
    expect(screen.getByText('Jobs Near You (3)')).toBeInTheDocument();
  });

  it('updates lists when location is selected', async () => {
    render(
      <BrowserRouter>
        <ProximitySearchScreen />
      </BrowserRouter>
    );

    await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

    const selectButton = screen.getByTestId('mock-autocomplete-select');
    fireEvent.click(selectButton);

    await waitFor(() => {
        // Job 1 should be visible
        expect(screen.getByText('Job 1')).toBeInTheDocument();
        // Job 2 should be visible
        expect(screen.getByText('Job 2')).toBeInTheDocument();
        // Job 3 (no location) should NOT be visible because filtering logic checks for lat/lon
        expect(screen.queryByText('Job 3')).not.toBeInTheDocument();

        // Count should be 2
        expect(screen.getByText('Jobs Near You (2)')).toBeInTheDocument();

        // Check for distance text - using getAllByText because multiple items will show distance
        expect(screen.getAllByText(/mi$/).length).toBeGreaterThan(0);
    });
  });
});
