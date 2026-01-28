import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import SearchScreen from './SearchScreen';
import { api } from '../services/api';
import { useUser } from '@clerk/clerk-react';
import { SettingsProvider } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    setTokenProvider: vi.fn(),
    api: {
        listCustomers: vi.fn(),
        listJobs: vi.fn(),
        listInvoices: vi.fn(),
        listQuotes: vi.fn(),
        listExpenses: vi.fn(),
        listRequests: vi.fn(),
        updateCustomer: vi.fn()
    }
}));

vi.mock('@clerk/clerk-react', () => ({
    useUser: vi.fn(),
    useAuth: vi.fn(() => ({
        getToken: vi.fn().mockResolvedValue('token'),
        isSignedIn: true,
        isLoaded: true
    }))
}));

vi.mock('../components/ProfileButton', () => ({
    default: () => <div data-testid="profile-button">Profile</div>
}));

const renderWithRouter = (initialEntries = ['/search']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <SettingsProvider>
                <Routes>
                    <Route path="/search" element={<SearchScreen />} />
                    <Route path="/clients/:id" element={<div>Client Profile</div>} />
                    <Route path="/schedule" element={<div>Schedule</div>} />
                </Routes>
            </SettingsProvider>
        </MemoryRouter>
    );
};

describe('SearchScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Default mock for a manager
        useUser.mockReturnValue({
            user: {
                publicMetadata: {
                    role: 'OWNER'
                }
            }
        });

        // Default empty responses
        api.listCustomers.mockResolvedValue([]);
        api.listJobs.mockResolvedValue([]);
        api.listInvoices.mockResolvedValue([]);
        api.listQuotes.mockResolvedValue([]);
        api.listExpenses.mockResolvedValue([]);
        api.listRequests.mockResolvedValue([]);
    });

    it('renders search input and filters for Manager/Owner', () => {
        renderWithRouter();
        expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
        
        const expectedFilters = ['All', 'Customers', 'Jobs', 'Invoices', 'Quotes', 'Expenses'];
        expectedFilters.forEach(filter => {
            expect(screen.getByText(filter)).toBeInTheDocument();
        });
    });

    it('hides Manager-only filters for regular Employee', () => {
        useUser.mockReturnValue({
            user: {
                publicMetadata: {
                    role: 'EMPLOYEE'
                }
            }
        });

        renderWithRouter();
        
        const restrictedFilters = ['Invoices', 'Quotes', 'Expenses'];
        restrictedFilters.forEach(filter => {
            expect(screen.queryByText(filter)).not.toBeInTheDocument();
        });

        const allowedFilters = ['All', 'Customers', 'Jobs'];
        allowedFilters.forEach(filter => {
            expect(screen.getByText(filter)).toBeInTheDocument();
        });
    });

    it('displays loading state while searching', async () => {
        // Mock API to be slow
        api.listCustomers.mockReturnValue(new Promise(resolve => setTimeout(() => resolve([]), 500)));
        
        renderWithRouter();
        
        const input = screen.getByPlaceholderText('Search...');
        fireEvent.change(input, { target: { value: 'John' } });

        // Wait for debounce and check for loading
        await waitFor(() => {
            expect(screen.getByRole('main').querySelector('.animate-spin')).toBeInTheDocument();
        }, { timeout: 1000 });
    });

    it('performs debounced search across all categories when "All" is selected', async () => {
        renderWithRouter();
        
        const input = screen.getByPlaceholderText('Search...');
        fireEvent.change(input, { target: { value: 'Test' } });

        await waitFor(() => {
            expect(api.listCustomers).toHaveBeenCalledWith({ search: 'Test' });
            expect(api.listJobs).toHaveBeenCalledWith({ search: 'Test' });
            expect(api.listInvoices).toHaveBeenCalledWith({ search: 'Test' });
            expect(api.listQuotes).toHaveBeenCalledWith({ search: 'Test' });
        }, { timeout: 1000 });
    });

    it('displays results correctly', async () => {
        const mockCustomer = { id: 1, name: 'John Doe', pipeline_stage: 'CONTACTED' };
        api.listCustomers.mockResolvedValue([mockCustomer]);
        api.listJobs.mockResolvedValue([{ jobs: [{ id: 101, description: 'Fix Leak', customer: { name: 'Jane' } }] }]);

        renderWithRouter();
        
        fireEvent.change(screen.getByPlaceholderText('Search...'), { target: { value: 'John' } });

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
            expect(screen.getByText('Fix Leak')).toBeInTheDocument();
        });

        expect(screen.getByText('Customer')).toBeInTheDocument();
        expect(screen.getByText('Jane')).toBeInTheDocument();
    });

    it('updates customer status via dropdown', async () => {
        const mockCustomer = { id: 1, name: 'John Doe', pipeline_stage: 'NOT_CONTACTED' };
        api.listCustomers.mockResolvedValue([mockCustomer]);

        renderWithRouter();
        
        fireEvent.change(screen.getByPlaceholderText('Search...'), { target: { value: 'John' } });

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
        });

        const select = screen.getByDisplayValue('Not Contacted');
        fireEvent.change(select, { target: { value: 'CONTACTED' } });

        expect(api.updateCustomer).toHaveBeenCalledWith(1, { pipeline_stage: 'CONTACTED' });
    });

    it('navigates to customer profile when result is clicked', async () => {
        api.listCustomers.mockResolvedValue([{ id: 'c1', name: 'John Doe' }]);

        renderWithRouter();
        
        fireEvent.change(screen.getByPlaceholderText('Search...'), { target: { value: 'John' } });

        await waitFor(() => {
            const resultItem = screen.getByText('John Doe').closest('div[class*="cursor-pointer"]');
            fireEvent.click(resultItem);
        });

        expect(screen.getByText('Client Profile')).toBeInTheDocument();
    });

    it('handles selectMode="customer" correctly', async () => {
        api.listCustomers.mockResolvedValue([{ id: 'c1', name: 'John Doe' }]);
        
        // Initial URL with selectMode
        renderWithRouter(['/search?selectMode=customer&returnTo=/jobs/new']);

        // Check if "Customers" filter is active by default
        const customerFilter = screen.getByText('Customers');
        expect(customerFilter).toHaveClass('bg-primary');

        fireEvent.change(screen.getByPlaceholderText('Search...'), { target: { value: 'John' } });

        await waitFor(() => {
            const resultItem = screen.getByText('John Doe').closest('div[class*="cursor-pointer"]');
            fireEvent.click(resultItem);
        });

        // This would navigate to returnTo + customerId
        // In our test router we don't have this exact route but we can verify the API wasn't called if it was just navigation
        // Actually we can't easily check the URL change in this setup without a more complex router mock or spying on navigate
    });
});
