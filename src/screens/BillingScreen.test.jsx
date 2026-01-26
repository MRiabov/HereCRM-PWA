import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import BillingScreen from './BillingScreen';
import { api } from '../services/api';
import { SettingsContext } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getBillingPrices: vi.fn(),
        createCheckoutSession: vi.fn()
    }
}));

const mockSettings = {
    seat_count: 1,
    employee_count: 1,
    billing_cycle_anchor: new Date().toISOString()
};

const renderWithContext = (ui) => {
    return render(
        <SettingsContext.Provider value={{ settings: mockSettings, updateSettings: vi.fn() }}>
            <MemoryRouter>
                {ui}
            </MemoryRouter>
        </SettingsContext.Provider>
    );
};

describe('BillingScreen', () => {
    const mockPrices = {
        products: {
            seat: { unit_amount_decimal: 50.00 }
        },
        addons: [
            { id: 'campaign_messaging', unit_amount_decimal: 25.00 }
        ]
    };

    beforeEach(() => {
        vi.clearAllMocks();
        api.getBillingPrices.mockResolvedValue(mockPrices);
    });

    it('renders current seats and base price', async () => {
        renderWithContext(<BillingScreen />);

        await waitFor(() => {
            expect(screen.getByText(/Current Seats: 1/)).toBeInTheDocument();
            expect(screen.getByText('$50')).toBeInTheDocument();
        });
    });

    it('updates total when seat count increases', async () => {
        renderWithContext(<BillingScreen />);

        await waitFor(() => {
            expect(screen.getByText('$50.00')).toBeInTheDocument();
        });

        const addBtn = screen.getByText('add').closest('button');
        fireEvent.click(addBtn);

        // 2 seats: 2 * 50 + 20 (management fee for seats > 1) = 120
        expect(screen.getByText('2')).toBeInTheDocument();
        expect(screen.getByText('$120.00')).toBeInTheDocument();
    });

    it('triggers upgrade session on button click', async () => {
        api.createCheckoutSession.mockResolvedValue({ url: 'https://checkout.stripe.com/test' });
        // Mock window.location
        const originalLocation = window.location;
        delete window.location;
        window.location = { href: '', origin: 'http://localhost' };

        renderWithContext(<BillingScreen />);

        await waitFor(() => {
            expect(screen.getByText('Confirm & Update Plan')).toBeInTheDocument();
        });

        const upgradeBtn = screen.getByText('Confirm & Update Plan');
        fireEvent.click(upgradeBtn);

        await waitFor(() => {
            expect(api.createCheckoutSession).toHaveBeenCalledWith({
                item_type: 'seat',
                item_id: null,
                success_url: expect.stringContaining('success=true'),
                cancel_url: expect.stringContaining('canceled=true')
            });
            expect(window.location.href).toBe('https://checkout.stripe.com/test');
        });

        window.location = originalLocation;
    });
});
