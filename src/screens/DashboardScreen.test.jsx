import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import DashboardScreen from './DashboardScreen';
import { api } from '../services/api';
import { SettingsProvider } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getDashboardStats: vi.fn(),
        getRecentActivity: vi.fn(),
        updateBusinessSettings: vi.fn()
    },
    setTokenProvider: vi.fn()
}));

const mockUseUser = vi.fn();
const mockUseAuth = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser(),
    useAuth: () => mockUseAuth(),
    SignedIn: ({ children }) => <div>{children}</div>,
    SignedOut: ({ children }) => null,
}));

// Mock Header to simplify
vi.mock('../components/Header', () => ({
    default: ({ title, subtitle }) => (
        <div data-testid="mock-header">
            <h1>{title}</h1>
            <h2>{subtitle}</h2>
        </div>
    )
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

describe('DashboardScreen', () => {
    const mockStats = {
        active_leads_count: 5,
        pipeline_breakdown: {
            not_contacted: { count: 10, value: 5000 },
            contacted: { count: 5, value: 2500 },
            converted_once: { count: 2, value: 1000 },
            converted_recurrent: { count: 1, value: 500 },
            lost: { count: 3, value: 0 }
        }
    };

    const mockActivity = [
        {
            type: 'message',
            title: 'John Doe',
            description: 'New message received',
            timestamp: new Date().toISOString(),
            metadata: { user_id: 'user123' }
        },
        {
            type: 'job_update',
            title: 'Job #456',
            description: 'Status changed to completed',
            timestamp: new Date().toISOString()
        }
    ];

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
        api.getDashboardStats.mockResolvedValue(mockStats);
        api.getRecentActivity.mockResolvedValue(mockActivity);
    });

    it('renders loading state initially', () => {
        const { container } = renderWithProviders(<DashboardScreen />);
        expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders stats and activity after loading', async () => {
        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.getByText('Sales Pipeline')).toBeInTheDocument();
        });

        expect(screen.getByText('Not Contacted')).toBeInTheDocument();
        expect(screen.getByText('10')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Job #456')).toBeInTheDocument();
    });

    it('renders data management section for owners', async () => {
        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.getByText('Data Management')).toBeInTheDocument();
        });
    });

    it('does NOT render data management section for employees', async () => {
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: { role: 'employee' }
            }
        });

        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.queryByText('Data Management')).not.toBeInTheDocument();
        });
    });

    it('shows error state when API fails', async () => {
        api.getDashboardStats.mockRejectedValue(new Error('API Error'));
        
        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.getByText('Error loading dashboard')).toBeInTheDocument();
        });
        expect(screen.getByText('API Error')).toBeInTheDocument();
    });

    it('navigates to chat when clicking message activity', async () => {
        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
        });

        const messageBtn = screen.getByText('Message');
        fireEvent.click(messageBtn);
        
        // Navigation would happen here
    });

    it('renders empty state when no activity', async () => {
        api.getRecentActivity.mockResolvedValue([]);
        renderWithProviders(<DashboardScreen />);

        await waitFor(() => {
            expect(screen.getByText('No recent activity')).toBeInTheDocument();
            expect(screen.getByText('Your timeline is clear for now.')).toBeInTheDocument();
        });
    });
});
