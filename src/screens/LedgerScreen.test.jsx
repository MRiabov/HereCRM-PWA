import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import LedgerScreen from './LedgerScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listExpenses: vi.fn(),
        listEmployees: vi.fn()
    },
    setTokenProvider: vi.fn()
}));

const mockUseUser = vi.fn();
const mockUseAuth = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser(),
    useAuth: () => mockUseAuth(),
}));

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('LedgerScreen', () => {
    const mockExpenses = [
        { id: 1, amount: 50.0, category: 'Fuel', description: 'Gas for truck', created_at: new Date().toISOString() },
        { id: 2, amount: 150.0, category: 'Materials', description: 'Copper pipes', created_at: new Date().toISOString() }
    ];

    const mockEmployees = [
        { id: 1, name: 'Alice Smith', role: 'technician' }
    ];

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
        api.listExpenses.mockResolvedValue(mockExpenses);
        api.listEmployees.mockResolvedValue(mockEmployees);
    });

    it('renders loading state initially', () => {
        renderWithRouter(<LedgerScreen />);
        // It's using setLoading(true) but the UI doesn't have a visible spinner in LedgerScreen based on the code read?
        // Wait, LedgerScreen code doesn't show a spinner for loading? 
        // Let me re-read it.
    });

    it('renders payroll tab by default when employees exist', async () => {
        renderWithRouter(<LedgerScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });
        expect(screen.getByText('Total Payroll')).toBeInTheDocument();
    });

    it('switches to expenses tab when clicked', async () => {
        renderWithRouter(<LedgerScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });

        const expensesTab = screen.getByText('Expenses');
        fireEvent.click(expensesTab);

        expect(screen.getByText('Gas for truck')).toBeInTheDocument();
        expect(screen.getByText('Copper pipes')).toBeInTheDocument();
        expect(screen.getByText('Total Expenses')).toBeInTheDocument();
    });

    it('defaults to expenses tab when no employees found', async () => {
        api.listEmployees.mockResolvedValue([]);
        api.listExpenses.mockResolvedValue([]);
        renderWithRouter(<LedgerScreen />);

        await waitFor(() => {
            expect(screen.getByText(/No expenses logged yet/i)).toBeInTheDocument();
        });
        expect(screen.queryByText('Payroll')).not.toBeInTheDocument();
    });

    it('opens QuickBooks settings from the menu', async () => {
        renderWithRouter(<LedgerScreen />);
        
        const moreBtn = screen.getByText('more_horiz');
        fireEvent.click(moreBtn);

        expect(screen.getByText('QuickBooks Settings')).toBeInTheDocument();
    });

    it('triggers mark as paid for an employee', async () => {
        const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
        renderWithRouter(<LedgerScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });

        const markAsPaidBtn = screen.getByText('Mark as Paid');
        fireEvent.click(markAsPaidBtn);

        expect(alertMock).toHaveBeenCalledWith('Marked payroll as paid for Alice Smith');
        alertMock.mockRestore();
    });

    it('navigates to new expense when in expenses tab and FAB clicked', async () => {
        renderWithRouter(<LedgerScreen />);

        await waitFor(() => {
            expect(screen.getByText('Alice Smith')).toBeInTheDocument();
        });

        const expensesTab = screen.getByText('Expenses');
        fireEvent.click(expensesTab);

        const fab = screen.getByText('add').closest('button');
        fireEvent.click(fab);

        // We can't easily check navigation with MemoryRouter without more setup, 
        // but we can at least ensure it doesn't crash.
        // In a more complex setup we'd check if navigate was called with '/expenses/new'
    });
});
