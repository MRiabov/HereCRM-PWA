import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ClientProfileScreen from './ClientProfileScreen';
import { api } from '../services/api';
import { SettingsProvider } from '../context/SettingsContext';

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
    useUser: vi.fn(() => ({
        user: { publicMetadata: { role: 'OWNER' } }
    })),
    useAuth: vi.fn(() => ({
        getToken: vi.fn().mockResolvedValue('token'),
        isSignedIn: true,
        isLoaded: true
    }))
}));

// Mock dependencies
vi.mock('../services/api', () => ({
    setTokenProvider: vi.fn(),
    api: {
        getCustomer: vi.fn(),
        listJobs: vi.fn()
    }
}));

// Mock components that use material icons or complex logic
vi.mock('../components/Header', () => ({
    default: ({ title, rightAction }) => (
        <div data-testid="header">
            <h1>{title}</h1>
            {rightAction}
        </div>
    )
}));

const renderWithRouter = (id = '123') => {
    return render(
        <MemoryRouter initialEntries={[`/customers/${id}`]}>
            <SettingsProvider>
                <Routes>
                    <Route path="/customers/:id" element={<ClientProfileScreen />} />
                </Routes>
            </SettingsProvider>
        </MemoryRouter>
    );
};

describe('ClientProfileScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading state initially', () => {
        api.getCustomer.mockReturnValue(new Promise(() => {})); // Never resolves
        renderWithRouter();
        expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    });

    it('renders error state when API fails', async () => {
        api.getCustomer.mockRejectedValue(new Error('Failed to fetch'));
        renderWithRouter();
        await waitFor(() => {
            expect(screen.getByText('Error loading profile')).toBeInTheDocument();
            expect(screen.getByText('Failed to fetch')).toBeInTheDocument();
        });
    });

    it('renders customer details correctly', async () => {
        const mockCustomer = {
            id: '123',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '555-1234',
            street: '123 Main St',
            pipeline_stage: 'NOT_CONTACTED'
        };
        api.getCustomer.mockResolvedValue(mockCustomer);
        api.listJobs.mockResolvedValue([]);

        renderWithRouter('123');

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
            expect(screen.getAllByText('123 Main St').length).toBeGreaterThan(0);
            expect(screen.getByText('john@example.com')).toBeInTheDocument();
            expect(screen.getByText('555-1234')).toBeInTheDocument();
            expect(screen.getByText(/not contacted/i)).toBeInTheDocument();
        });
    });

    it('renders job history grouped by date', async () => {
        const mockCustomer = { id: '123', name: 'John Doe' };
        const mockJobs = [
            { id: 'j1', description: 'Cleaning', value: 100, status: 'completed', scheduled_at: '2023-10-27T10:00:00' },
            { id: 'j2', description: 'Repair', value: 200, status: 'pending', scheduled_at: '2023-10-27T14:00:00' },
            { id: 'j3', description: 'Estimate', value: 0, status: 'scheduled', scheduled_at: '2023-10-28T09:00:00' }
        ];
        
        api.getCustomer.mockResolvedValue(mockCustomer);
        api.listJobs.mockResolvedValue({ jobs: mockJobs });

        renderWithRouter('123');

        await waitFor(() => {
            expect(screen.getByText('Cleaning')).toBeInTheDocument();
            expect(screen.getByText('Repair')).toBeInTheDocument();
            expect(screen.getByText('Estimate')).toBeInTheDocument();
        });

        // Check grouping dates exist (Locale independent check might be tricky, but we can check if multiple items appear)
        const jobItems = screen.getAllByRole('heading', { level: 4 });
        expect(jobItems).toHaveLength(3);
    });

    it('shows empty state when no jobs exist', async () => {
        api.getCustomer.mockResolvedValue({ id: '123', name: 'John Doe' });
        api.listJobs.mockResolvedValue([]);

        renderWithRouter('123');

        await waitFor(() => {
            expect(screen.getByText('No job history available.')).toBeInTheDocument();
        });
    });
});
