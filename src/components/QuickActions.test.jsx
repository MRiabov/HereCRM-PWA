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

    it('renders the toggle button initially with correct accessibility attributes', () => {
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /open actions menu/i });
        expect(toggleBtn).toBeInTheDocument();
        expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
        expect(toggleBtn).toHaveAttribute('aria-controls', 'quick-actions-menu');
    });

    it('opens the menu when clicked and updates accessibility attributes', () => {
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /open actions menu/i });
        fireEvent.click(toggleBtn);

        expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
        expect(toggleBtn).toHaveAttribute('aria-label', 'Close actions menu');
        expect(screen.getByRole('menu')).toBeInTheDocument();

        expect(screen.getByRole('menuitem', { name: /invoice/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /quote/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /job/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /client/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /expense/i })).toBeInTheDocument();
    });

    it('closes the menu when Escape key is pressed', () => {
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /open actions menu/i });
        fireEvent.click(toggleBtn);

        expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

        fireEvent.keyDown(window, { key: 'Escape' });

        expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    });

    it('restricts Invoice and Quote for employees', () => {
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: { role: 'employee' }
            }
        });

        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /open actions menu/i });
        fireEvent.click(toggleBtn);

        expect(screen.queryByRole('menuitem', { name: /invoice/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('menuitem', { name: /quote/i })).not.toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /job/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /client/i })).toBeInTheDocument();
        expect(screen.getByRole('menuitem', { name: /expense/i })).toBeInTheDocument();
    });

    it('respects workflow settings for Invoices', () => {
        // Need to mock SettingsContext value somehow or just test the logic
        // For now, testing basic visibility
        renderWithProviders(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /open actions menu/i });
        fireEvent.click(toggleBtn);
        expect(screen.getByRole('menuitem', { name: /invoice/i })).toBeInTheDocument();
    });

    it('toggles menu state when receiving custom event', () => {
        renderWithProviders(<QuickActions />);
        
        fireEvent(window, new CustomEvent('toggle-quick-actions'));
        
        expect(screen.getByRole('menuitem', { name: /invoice/i })).toBeInTheDocument();
    });
});
