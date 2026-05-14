import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TechnicianTrackingScreen from './TechnicianTrackingScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { useUser } from '@clerk/clerk-react';

// Mock dependencies
vi.mock('../services/api', () => ({
  api: {
    listJobs: vi.fn(),
  },
}));

vi.mock('../context/SettingsContext', () => ({
  useSettings: vi.fn(),
}));

vi.mock('@clerk/clerk-react', () => ({
  useUser: vi.fn(),
}));

const navigateMock = vi.fn();
vi.mock('react-router-dom', () => ({
  useNavigate: () => navigateMock,
}));

// Mock Leaflet components to spy on renders
const MockMarker = vi.fn(({ children }) => <div>MarkerMock {children}</div>);
const MockPolyline = vi.fn(() => <div>PolylineMock</div>);

vi.mock('react-leaflet', () => {
  return {
    MapContainer: ({ children }) => <div>MapContainer {children}</div>,
    TileLayer: () => <div>TileLayer</div>,
    Marker: (props) => MockMarker(props),
    Popup: ({ children }) => <div>Popup {children}</div>,
    Polyline: React.memo((props) => MockPolyline(props)),
    useMap: () => ({ fitBounds: vi.fn(), flyTo: vi.fn() }),
  };
});

// Mock L (Leaflet) global object
vi.mock('leaflet', () => {
  class Icon {
    constructor(options) {
      this.options = options;
    }
  }
  Icon.Default = {
    prototype: { _getIconUrl: vi.fn() },
    mergeOptions: vi.fn(),
  };

  return {
    default: {
      Icon: Icon,
      latLngBounds: vi.fn(),
    },
  };
});

describe('TechnicianTrackingScreen Re-renders', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    useUser.mockReturnValue({
      user: { id: 'user_1', publicMetadata: { role: 'MANAGER' } },
      isLoaded: true,
      isSignedIn: true,
    });

    useSettings.mockReturnValue({
      employees: [
        {
          id: 'emp_1',
          name: 'Tech 1',
          current_latitude: 53.3,
          current_longitude: -6.2,
          role: 'TECHNICIAN'
        },
        {
            id: 'emp_2',
            name: 'Tech 2',
            current_latitude: 53.4,
            current_longitude: -6.3,
            role: 'TECHNICIAN'
        }
      ],
      isSingleUserBusiness: false,
      isAtLeastManager: true,
      user: { id: 'user_1' }
    });

    api.listJobs.mockResolvedValue([
      {
        jobs: [
          {
            id: 1,
            latitude: 53.35,
            longitude: -6.25,
            description: 'Job 1',
            scheduled_at: new Date().toISOString(),
          },
        ],
      },
    ]);

    // Mock navigator.geolocation
    Object.defineProperty(global.navigator, 'geolocation', {
      value: {
        watchPosition: vi.fn(),
        clearWatch: vi.fn(),
      },
      writable: true,
    });
  });

  it('re-renders Polyline and Technician Markers unnecessarily', async () => {
    const { getByTitle } = render(<TechnicianTrackingScreen />);

    // Wait for initial render and data fetch
    await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

    // Wait for Polyline to be rendered initially
    await waitFor(() => {
        expect(MockPolyline).toHaveBeenCalled();
    });

    // Clear initial render counts
    MockMarker.mockClear();
    MockPolyline.mockClear();

    // Trigger a state change that shouldn't affect markers (e.g., Compass Mode)
    // Compass mode only changes the transform style of the container,
    // but because it's state in the parent, it triggers a re-render of the parent.
    const compassBtn = getByTitle('Compass Mode (Twist Map)');
    fireEvent.click(compassBtn);

    // Wait for any potential effects
    await waitFor(() => {});

    // Expectation: If optimized, these should NOT re-render (count = 0)
    console.log('Polyline render count:', MockPolyline.mock.calls.length);
    console.log('Marker render count:', MockMarker.mock.calls.length);

    // We expect 0 re-renders because props are stable and components are memoized
    expect(MockPolyline.mock.calls.length).toBe(0);
    expect(MockMarker.mock.calls.length).toBe(0);
  });
});
