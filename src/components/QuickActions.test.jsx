import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import QuickActions from './QuickActions';
import { useSettings } from '../context/SettingsContext';

const mockUseUser = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser(),
    useAuth: vi.fn(),
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn()
}));

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('QuickActions', () => {
    const mockSettings = {
        workflow_invoicing: 'manual',
        workflow_quoting: 'manual'
    };

    beforeEach(() => {
        vi.clearAllMocks();
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: { role: 'OWNER' }
            }
        });
        useSettings.mockReturnValue({
            settings: mockSettings
        });
    });

    it('renders the toggle button initially', () => {
        renderWithRouter(<QuickActions />);
        expect(screen.getByRole('button', { name: /toggle quick actions/i })).toBeInTheDocument();
    });

    it('opens the menu when clicked', () => {
        renderWithRouter(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /toggle quick actions/i });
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
                publicMetadata: { role: 'EMPLOYEE' }
            }
        });

        renderWithRouter(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /toggle quick actions/i });
        fireEvent.click(toggleBtn);

        expect(screen.queryByText('Invoice')).not.toBeInTheDocument();
        expect(screen.queryByText('Quote')).not.toBeInTheDocument();
        expect(screen.getByText('Job')).toBeInTheDocument();
        expect(screen.getByText('Client')).toBeInTheDocument();
        expect(screen.getByText('Expense')).toBeInTheDocument();
    });

    it('hides Invoices when workflow is set to never', () => {
        useSettings.mockReturnValue({
            settings: { ...mockSettings, workflow_invoicing: 'never' }
        });

        renderWithRouter(<QuickActions />);
        const toggleBtn = screen.getByRole('button', { name: /toggle quick actions/i });
        fireEvent.click(toggleBtn);
        
        expect(screen.queryByText('Invoice')).not.toBeInTheDocument();
        expect(screen.getByText('Quote')).toBeInTheDocument();
    });

    it('toggles menu state when receiving custom event', () => {
        renderWithRouter(<QuickActions />);
        
        fireEvent(window, new CustomEvent('toggle-quick-actions'));
        
        expect(screen.getByText('Invoice')).toBeInTheDocument();
    });
});
