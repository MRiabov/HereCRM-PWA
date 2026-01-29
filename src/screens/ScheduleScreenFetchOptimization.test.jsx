import React from 'react';
import { render, waitFor, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ScheduleScreen from './ScheduleScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listJobs: vi.fn(),
        updateJob: vi.fn()
    }
}));

const mockUseUser = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser()
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn()
}));

// Mock child components to simplify testing
vi.mock('../components/Header', () => ({ default: () => <div data-testid="header" /> }));
vi.mock('../components/LoadingState', () => ({ default: () => <div data-testid="loading" /> }));
vi.mock('../components/ErrorState', () => ({ default: () => <div data-testid="error" /> }));
vi.mock('../components/UnscheduledJobs', () => ({ default: () => <div data-testid="unscheduled-jobs" /> }));

describe('ScheduleScreen Fetch Optimization', () => {
    beforeEach(() => {
        vi.clearAllMocks();

        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: {
                    role: 'MANAGER' // Ensure we trigger unscheduled fetch
                }
            }
        });

        useSettings.mockReturnValue({
            employees: [],
            isSingleUserBusiness: false,
            settings: { workflow_distance_unit: 'mi' }
        });
    });

    it('should fetch scheduled and unscheduled jobs in parallel', async () => {
        let resolveScheduled;
        let resolveUnscheduled;

        const scheduledPromise = new Promise(resolve => {
            resolveScheduled = resolve;
        });
        const unscheduledPromise = new Promise(resolve => {
            resolveUnscheduled = resolve;
        });

        api.listJobs.mockImplementation((params) => {
            if (params && params.unscheduled) {
                return unscheduledPromise;
            }
            return scheduledPromise;
        });

        render(
            <MemoryRouter>
                <ScheduleScreen />
            </MemoryRouter>
        );

        // Allow effects to run. Since we are using real timers, we might need a small delay
        // or just wait for the mock calls if we are confident they happen in the first render cycle/effect.
        // However, useEffect is async.

        // We wait until api.listJobs is called at least once.
        await waitFor(() => expect(api.listJobs).toHaveBeenCalled());

        // Now we check if it was called twice concurrently.
        // If it was sequential, it would be called once, then await, then second call.
        // Since we haven't resolved the first one, the second one should already be called if parallel.

        // Wait a tick just to be sure
        await new Promise(r => setTimeout(r, 10));

        expect(api.listJobs).toHaveBeenCalledTimes(2);

        const calls = api.listJobs.mock.calls;
        const hasScheduled = calls.some(args => !args[0]?.unscheduled);
        const hasUnscheduled = calls.some(args => args[0]?.unscheduled);

        expect(hasScheduled).toBe(true);
        expect(hasUnscheduled).toBe(true);

        // Clean up promises to finish the test cleanly
        resolveScheduled([{ jobs: [] }]);
        resolveUnscheduled([{ jobs: [] }]);

        await waitFor(() => expect(screen.queryByTestId('loading')).not.toBeInTheDocument());
    });
});
