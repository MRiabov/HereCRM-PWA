import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import SettingsScreen from './SettingsScreen';
import { api } from '../services/api';
import { BrowserRouter } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';

// Mock API
vi.mock('../services/api', () => ({
    api: {
        disconnectGoogleCalendar: vi.fn(),
        getGoogleCalendarAuthUrl: vi.fn()
    }
}));

// Mock React Router
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
    useClerk: vi.fn(),
}));

// Mock SettingsContext
vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn(),
}));

// Mock Header
vi.mock('../components/Header', () => ({
    default: ({ title, subtitle }) => (
        <div data-testid="header">
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    )
}));

describe('SettingsScreen', () => {
    const mockUser = {
        publicMetadata: {
            role: 'OWNER'
        }
    };

    const mockSettings = {
        seat_count: 5,
        employee_count: 2,
        quickbooks_connected: false
    };

    const mockIntegrations = {
        google_calendar: {
            connected: false,
            email: null
        }
    };

    const mockFetchIntegrations = vi.fn();
    const mockOpenUserProfile = vi.fn();
    const mockSignOut = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        
        useClerk.mockReturnValue({
            user: mockUser,
            openUserProfile: mockOpenUserProfile,
            signOut: mockSignOut
        });

        useSettings.mockReturnValue({
            settings: mockSettings,
            integrations: mockIntegrations,
            fetchIntegrations: mockFetchIntegrations,
            isAtLeastManager: true,
            isOwner: true
        });

        // Mock window.confirm
        window.confirm = vi.fn().mockReturnValue(true);
        // Mock window.location.href
        delete window.location;
        window.location = { href: '' };
    });

    it('renders all sections for an OWNER', () => {
        render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('Profile')).toBeInTheDocument();
        expect(screen.getByText('Operations')).toBeInTheDocument();
        expect(screen.getByText('Marketing', { selector: 'h2' })).toBeInTheDocument();
        expect(screen.getByText('Integrations')).toBeInTheDocument();
        expect(screen.getByText('Billing', { selector: 'h2' })).toBeInTheDocument();
    });

    it('hides OWNER/MANAGER sections for an EMPLOYEE', () => {
        useClerk.mockReturnValue({
            user: { publicMetadata: { role: 'EMPLOYEE' } },
            openUserProfile: mockOpenUserProfile,
            signOut: mockSignOut
        });
        useSettings.mockReturnValue({
            settings: mockSettings,
            integrations: mockIntegrations,
            fetchIntegrations: mockFetchIntegrations,
            isAtLeastManager: false,
            isOwner: false
        });

        render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        expect(screen.queryByText('Operations')).not.toBeInTheDocument();
        expect(screen.queryByText('Marketing', { selector: 'h2' })).not.toBeInTheDocument();
        expect(screen.queryByText('Billing')).not.toBeInTheDocument();
        expect(screen.getByText('Profile')).toBeInTheDocument();
        expect(screen.getByText('Integrations')).toBeInTheDocument();
    });

    it('toggles dark mode', () => {
        const { container } = render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        const darkModeButton = screen.getByText('Dark Mode').closest('button');
        
        // Initial state (light)
        expect(document.documentElement.classList.contains('dark')).toBe(false);

        fireEvent.click(darkModeButton);
        expect(document.documentElement.classList.contains('dark')).toBe(true);

        fireEvent.click(darkModeButton);
        expect(document.documentElement.classList.contains('dark')).toBe(false);
    });

    it('handles sign out', async () => {
        render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        const signOutButton = screen.getByText('Sign Out').closest('button');
        fireEvent.click(signOutButton);

        expect(mockSignOut).toHaveBeenCalled();
        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith('/sign-in');
        });
    });

    it('opens clerk user profile', () => {
        render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        const profileButton = screen.getByText('Login & Security').closest('button');
        fireEvent.click(profileButton);

        expect(mockOpenUserProfile).toHaveBeenCalled();
    });

    it('navigates to sub-settings screens', () => {
        render(
            <BrowserRouter>
                <SettingsScreen />
            </BrowserRouter>
        );

        fireEvent.click(screen.getByText('Workflow Settings').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/settings/workflow');

        fireEvent.click(screen.getByText('Service Catalog').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/catalog');

        fireEvent.click(screen.getByText('Invite Team').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/settings/invite');

        fireEvent.click(screen.getByText('Campaigns').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/marketing');

        fireEvent.click(screen.getByText('Automatic Messaging').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/settings/automatic-messaging');

        fireEvent.click(screen.getByText('Accounting Settings').closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/settings/accounting');

        fireEvent.click(screen.getByText('Billing', { selector: 'h3' }).closest('button'));
        expect(mockNavigate).toHaveBeenCalledWith('/settings/billing');
    });

    describe('Google Calendar Integration', () => {
        it('handles connection flow', async () => {
            api.getGoogleCalendarAuthUrl.mockResolvedValue({ auth_url: 'https://google.com/auth' });

            render(
                <BrowserRouter>
                    <SettingsScreen />
                </BrowserRouter>
            );

            const googleButton = screen.getByText('Google Calendar').closest('button');
            fireEvent.click(googleButton);

            await waitFor(() => {
                expect(api.getGoogleCalendarAuthUrl).toHaveBeenCalled();
                expect(window.location.href).toBe('https://google.com/auth');
            });
        });

        it('handles disconnection flow', async () => {
            useSettings.mockReturnValue({
                settings: mockSettings,
                integrations: {
                    google_calendar: { connected: true, email: 'test@example.com' }
                },
                fetchIntegrations: mockFetchIntegrations,
                isAtLeastManager: true,
                isOwner: true
            });

            render(
                <BrowserRouter>
                    <SettingsScreen />
                </BrowserRouter>
            );

            expect(screen.getByText('Connected (test@example.com)')).toBeInTheDocument();

            const googleButton = screen.getByText('Google Calendar').closest('button');
            fireEvent.click(googleButton);

            expect(window.confirm).toHaveBeenCalledWith("Disconnect Google Calendar? Future jobs will not sync.");
            
            await waitFor(() => {
                expect(api.disconnectGoogleCalendar).toHaveBeenCalled();
                expect(mockFetchIntegrations).toHaveBeenCalled();
            });
        });
    });
});
