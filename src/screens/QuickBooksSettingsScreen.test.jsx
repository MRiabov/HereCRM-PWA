import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import QuickBooksSettingsScreen from './QuickBooksSettingsScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { BrowserRouter } from 'react-router-dom';

// Mock API
vi.mock('../services/api', () => ({
    api: {
        getQBConnectUrl: vi.fn(),
        triggerQBSync: vi.fn(),
        disconnectQB: vi.fn()
    }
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

describe('QuickBooksSettingsScreen', () => {
    const mockSettings = {
        quickbooks_connected: false,
        quickbooks_last_sync: null
    };

    const mockFetchSettings = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        
        useSettings.mockReturnValue({
            settings: mockSettings,
            fetchSettings: mockFetchSettings
        });

        // Mock window.location.href
        delete window.location;
        window.location = { href: '', pathname: '/settings/quickbooks', search: '' };
        window.history.replaceState = vi.fn();
        window.confirm = vi.fn().mockReturnValue(true);
    });

    it('renders disconnected state correctly', () => {
        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('Not connected')).toBeInTheDocument();
        expect(screen.getByText('Connect')).toBeInTheDocument();
    });

    it('renders connected state correctly', () => {
        useSettings.mockReturnValue({
            settings: {
                quickbooks_connected: true,
                quickbooks_last_sync: '2023-10-01T12:00:00Z'
            },
            fetchSettings: mockFetchSettings
        });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('Connected')).toBeInTheDocument();
        expect(screen.getByText('Sync Now')).toBeInTheDocument();
        expect(screen.getByText('Disconnect')).toBeInTheDocument();
        expect(screen.getByText(/Oct 1, 2023/)).toBeInTheDocument();
    });

    it('handles QB connect action', async () => {
        api.getQBConnectUrl.mockResolvedValue({ url: 'https://quickbooks.com/auth' });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        const connectButton = screen.getByText('Connect');
        fireEvent.click(connectButton);

        await waitFor(() => {
            expect(api.getQBConnectUrl).toHaveBeenCalled();
            expect(window.location.href).toBe('https://quickbooks.com/auth');
        });
    });

    it('handles QB sync action', async () => {
        api.triggerQBSync.mockResolvedValue(true);
        useSettings.mockReturnValue({
            settings: { ...mockSettings, quickbooks_connected: true },
            fetchSettings: mockFetchSettings
        });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        const syncButton = screen.getByText('Sync Now');
        fireEvent.click(syncButton);

        expect(screen.getByText('Sync Now')).toBeDisabled();
        
        await waitFor(() => {
            expect(api.triggerQBSync).toHaveBeenCalled();
            expect(screen.getByText('QuickBooks sync triggered successfully!')).toBeInTheDocument();
            expect(mockFetchSettings).toHaveBeenCalled();
        });
    });

    it('handles QB disconnect action', async () => {
        api.disconnectQB.mockResolvedValue(true);
        useSettings.mockReturnValue({
            settings: { ...mockSettings, quickbooks_connected: true },
            fetchSettings: mockFetchSettings
        });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        const disconnectButton = screen.getByText('Disconnect');
        fireEvent.click(disconnectButton);

        expect(window.confirm).toHaveBeenCalled();
        
        await waitFor(() => {
            expect(api.disconnectQB).toHaveBeenCalled();
            expect(screen.getByText('QuickBooks disconnected successfully.')).toBeInTheDocument();
            expect(mockFetchSettings).toHaveBeenCalled();
        });
    });

    it('handles success callback from URL', () => {
        vi.stubGlobal('location', {
            ...window.location,
            search: '?qb_success=true'
        });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('QuickBooks connected successfully!')).toBeInTheDocument();
        expect(window.history.replaceState).toHaveBeenCalled();
        expect(mockFetchSettings).toHaveBeenCalled();

        vi.unstubAllGlobals();
    });

    it('handles error callback from URL', () => {
        vi.stubGlobal('location', {
            ...window.location,
            search: '?qb_error=true'
        });

        render(
            <BrowserRouter>
                <QuickBooksSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('Failed to connect QuickBooks. Please try again.')).toBeInTheDocument();
        expect(window.history.replaceState).toHaveBeenCalled();

        vi.unstubAllGlobals();
    });
});
