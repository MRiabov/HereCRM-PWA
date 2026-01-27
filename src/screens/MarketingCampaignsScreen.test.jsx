import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import MarketingCampaignsScreen from './MarketingCampaignsScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listCampaigns: vi.fn()
    }
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn()
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

describe('MarketingCampaignsScreen', () => {
    const mockCampaigns = [
        { id: 1, name: 'Service Reminder', status: 'completed', created_at: '2023-10-27T10:00:00Z' },
        { id: 2, name: 'Holiday Promo', status: 'sending', created_at: '2023-10-28T10:00:00Z' }
    ];

    beforeEach(() => {
        vi.clearAllMocks();
        useSettings.mockReturnValue({ settings: {} });
        api.listCampaigns.mockResolvedValue(mockCampaigns);
    });

    it('renders campaigns correctly', async () => {
        render(
            <MemoryRouter>
                <MarketingCampaignsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();
        });

        expect(screen.getByText(/Marketing/i)).toBeInTheDocument();
        expect(screen.getByText('Service Reminder')).toBeInTheDocument();
        expect(screen.getByText('Holiday Promo')).toBeInTheDocument();
        expect(screen.getByText('COMPLETED')).toBeInTheDocument();
        expect(screen.getByText('SENDING')).toBeInTheDocument();
    });

    it('navigates to new campaign screen', async () => {
        render(
            <MemoryRouter>
                <MarketingCampaignsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();
        });

        const fab = screen.getByText('add').closest('button');
        fireEvent.click(fab);

        expect(mockNavigate).toHaveBeenCalledWith('/marketing/new');
    });

    it('navigates to campaign details when clicked', async () => {
        render(
            <MemoryRouter>
                <MarketingCampaignsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();
        });

        const card = screen.getByText('Service Reminder').closest('div');
        fireEvent.click(card);

        expect(mockNavigate).toHaveBeenCalledWith('/marketing/1');
    });

    it('shows empty state when no campaigns exist', async () => {
        api.listCampaigns.mockResolvedValue([]);
        render(
            <MemoryRouter>
                <MarketingCampaignsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText(/No campaigns yet/i)).toBeInTheDocument();
        });
    });

    it('handles API errors gracefully', async () => {
        api.listCampaigns.mockRejectedValue(new Error('Failed to fetch'));
        render(
            <MemoryRouter>
                <MarketingCampaignsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument();
        });
    });
});
