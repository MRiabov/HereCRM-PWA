import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import PipelineScreen from './PipelineScreen';
import { api } from '../services/api';
import { SettingsProvider } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listCustomers: vi.fn(),
        getDashboardStats: vi.fn(),
        updateCustomer: vi.fn()
    },
    setTokenProvider: vi.fn()
}));

const mockUseUser = vi.fn();
const mockUseAuth = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser(),
    useAuth: () => mockUseAuth(),
}));

const renderWithProviders = (ui) => {
    return render(
        <MemoryRouter>
            <SettingsProvider>
                {ui}
            </SettingsProvider>
        </MemoryRouter>
    );
};

describe('PipelineScreen', () => {
    const mockCustomers = [
        { id: 1, name: 'Alice Smith', phone: '1234567890', pipeline_stage: 'contacted' },
        { id: 2, name: 'Bob Jones', phone: '9876543210', pipeline_stage: 'not_contacted' }
    ];

    const mockStats = {
        pipeline_breakdown: {
            not_contacted: { count: 10, value: 5000 },
            contacted: { count: 5, value: 2500 }
        }
    };

    beforeEach(() => {
        vi.clearAllMocks();
        mockUseUser.mockReturnValue({
            user: { publicMetadata: { role: 'owner' } }
        });
        mockUseAuth.mockReturnValue({
            getToken: vi.fn().mockResolvedValue('token'),
            isSignedIn: true,
            isLoaded: true
        });
        api.listCustomers.mockResolvedValue(mockCustomers);
        api.getDashboardStats.mockResolvedValue(mockStats);
    });

    it('renders loading state initially', () => {
        renderWithProviders(<PipelineScreen />);
        expect(document.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders customer list and stats after loading', async () => {
        renderWithProviders(<PipelineScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
            expect(screen.getByText('Bob Jones')).toBeInTheDocument();
        });

        expect(screen.getAllByText('Lead')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Not Contacted')[0]).toBeInTheDocument();
    });

    it('filters customers when a stage is clicked', async () => {
        renderWithProviders(<PipelineScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });

        const leadStage = screen.getAllByText('Lead')[0];
        fireEvent.click(leadStage);

        await waitFor(() => {
            expect(api.listCustomers).toHaveBeenCalledWith(expect.objectContaining({
                pipeline_stage: 'contacted'
            }));
        });
    });

    it('updates customer status when select changes', async () => {
        renderWithProviders(<PipelineScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });

        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[0], { target: { value: 'converted_once' } });

        await waitFor(() => {
            expect(api.updateCustomer).toHaveBeenCalledWith(1, { pipeline_stage: 'converted_once' });
        });
    });

    it('shows empty state when no customers found', async () => {
        api.listCustomers.mockResolvedValue([]);
        renderWithProviders(<PipelineScreen />);

        await waitFor(() => {
            expect(screen.getByText('No customers found in this stage.')).toBeInTheDocument();
        });
    });
});
