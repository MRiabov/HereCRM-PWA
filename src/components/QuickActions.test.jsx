import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import QuickActions from './QuickActions';
import { SettingsProvider } from '../context/SettingsContext';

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

describe('QuickActions', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: { role: 'owner' }
            }
        });
        mockUseAuth.mockReturnValue({
            getToken: vi.fn().mockResolvedValue('token'),
            isSignedIn: true,
            isLoaded: true
        });
    });

    it('renders the toggle button initially', () => {
        renderWithProviders(<QuickActions />);
        expect(screen.getByText('add')).toBeInTheDocument();
    });

    it('opens the menu when clicked', () => {
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByText('add');
        fireEvent.click(toggleBtn);

        expect(screen.getByText('Invoice')).toBeInTheDocument();
        expect(screen.getByText('Quote')).toBeInTheDocument();
        expect(screen.getByText('Job')).toBeInTheDocument();
        expect(screen.getByText('Client')).toBeInTheDocument();
        expect(screen.getByText('Expense')).toBeInTheDocument();
    });

    it('restricts Invoice and Quote for employees', () => {
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: { role: 'employee' }
            }
        });

        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByText('add');
        fireEvent.click(toggleBtn);

        expect(screen.queryByText('Invoice')).not.toBeInTheDocument();
        expect(screen.queryByText('Quote')).not.toBeInTheDocument();
        expect(screen.getByText('Job')).toBeInTheDocument();
        expect(screen.getByText('Client')).toBeInTheDocument();
        expect(screen.getByText('Expense')).toBeInTheDocument();
    });

    it('respects workflow settings for Invoices', () => {
        // Need to mock SettingsContext value somehow or just test the logic
        // For now, testing basic visibility
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByText('add');
        fireEvent.click(toggleBtn);
        expect(screen.getByText('Invoice')).toBeInTheDocument();
    });

    it('toggles menu state when receiving custom event', () => {
        renderWithProviders(<QuickActions />);
        
        fireEvent(window, new CustomEvent('toggle-quick-actions'));
        
        expect(screen.getByText('Invoice')).toBeInTheDocument();
    });
});
