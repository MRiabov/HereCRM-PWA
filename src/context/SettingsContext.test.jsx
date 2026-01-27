import React, { useState } from 'react';
import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SettingsProvider, useSettings } from './SettingsContext';
import { api, setTokenProvider } from '../services/api';
import { useAuth, useUser } from '@clerk/clerk-react';

// Mock api
vi.mock('../services/api', () => ({
    api: {
        getBusinessSettings: vi.fn(),
        getBusinessInfo: vi.fn(),
        getIntegrationsStatus: vi.fn(),
        updateBusinessSettings: vi.fn(),
        listEmployees: vi.fn()
    },
    setTokenProvider: vi.fn()
}));

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
    useAuth: vi.fn(),
    useUser: vi.fn()
}));

const TestComponent = () => {
    const { settings, loading, updateSettings } = useSettings();
    if (loading) return <div>Loading...</div>;
    return (
        <div>
            <div data-testid="city">{settings.default_city}</div>
            <button onClick={() => updateSettings({ default_city: 'London' }).catch(() => {})}>Update</button>
        </div>
    );
};

// Component for performance testing
const PerformanceConsumer = ({ onRender }) => {
    const context = useSettings();
    onRender(context);
    return <div>PerformanceConsumer: {context.loading ? 'Loading' : 'Loaded'}</div>;
};

const PerformanceWrapper = ({ onRender }) => {
    const [count, setCount] = useState(0);
    return (
        <>
            <button data-testid="rerender" onClick={() => setCount(c => c + 1)}>Re-render {count}</button>
            <SettingsProvider>
                <PerformanceConsumer onRender={onRender} />
            </SettingsProvider>
        </>
    );
};

describe('SettingsContext', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        useAuth.mockReturnValue({
            isLoaded: true,
            isSignedIn: true,
            getToken: vi.fn().mockResolvedValue('token')
        });
        useUser.mockReturnValue({
            user: { publicMetadata: { business_id: 123 } }
        });
        api.getBusinessSettings.mockResolvedValue({ default_city: 'Berlin' });
        api.getBusinessInfo.mockResolvedValue({ seat_count: 5 });
        api.getIntegrationsStatus.mockResolvedValue({});
        api.listEmployees.mockResolvedValue([]);
    });

    it('fetches settings on mount if signed in', async () => {
        render(
            <SettingsProvider>
                <TestComponent />
            </SettingsProvider>
        );

        expect(screen.getByText('Loading...')).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.getByTestId('city')).toHaveTextContent('Berlin');
        });

        expect(api.getBusinessSettings).toHaveBeenCalled();
        expect(setTokenProvider).toHaveBeenCalled();
    });

    it('does not fetch if not signed in (onboarding state)', async () => {
        useUser.mockReturnValue({
            user: { publicMetadata: {} } // No business_id
        });

        render(
            <SettingsProvider>
                <TestComponent />
            </SettingsProvider>
        );

        await waitFor(() => {
            expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
        });

        expect(api.getBusinessSettings).not.toHaveBeenCalled();
    });

    it('handles optimistic updates and reverts on failure', async () => {
        let rejectUpdate;
        const updatePromise = new Promise((_, reject) => {
            rejectUpdate = reject;
        });
        api.updateBusinessSettings.mockReturnValue(updatePromise);
        
        render(
            <SettingsProvider>
                <TestComponent />
            </SettingsProvider>
        );

        await waitFor(() => {
            expect(screen.getByTestId('city')).toHaveTextContent('Berlin');
        });

        const updateBtn = screen.getByText('Update');
        
        fireEvent.click(updateBtn);

        // Optimistic update should happen immediately
        await waitFor(() => {
            expect(screen.getByTestId('city')).toHaveTextContent('London');
        });

        // Now fail the API call
        await act(async () => {
            try {
                rejectUpdate(new Error('Update failed'));
            } catch (e) {}
        });

        // Then it should revert (fetchSettings called again)
        await waitFor(() => {
            expect(api.getBusinessSettings).toHaveBeenCalledTimes(2);
            expect(screen.getByTestId('city')).toHaveTextContent('Berlin');
        });
    });

    it('maintains referential stability of context value across parent re-renders', async () => {
        // Setup for fast loading
        useUser.mockReturnValue({
            user: { publicMetadata: {} } // No business_id, skips fetch, loading false immediately
        });

        const renders = [];
        const onRender = (ctx) => renders.push(ctx);

        render(<PerformanceWrapper onRender={onRender} />);

        // Wait until context is loaded
        await waitFor(() => {
             const lastCtx = renders[renders.length - 1];
             if (lastCtx && lastCtx.loading === false) return;
             throw new Error('Still loading');
        });

        const firstRenderValue = renders[renders.length - 1];

        // Trigger re-render of the wrapper (parent)
        await act(async () => {
            screen.getByTestId('rerender').click();
        });

        const secondRenderValue = renders[renders.length - 1];

        // Ensure the value object is the same reference
        expect(secondRenderValue).toBe(firstRenderValue);
    });
});
