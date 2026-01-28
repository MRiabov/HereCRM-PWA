import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ScheduleScreen from './ScheduleScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import * as distanceUtils from '../utils/distance';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listEmployees: vi.fn(),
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

// Mock calculateDistance to count calls
vi.mock('../utils/distance', () => ({
    calculateDistance: vi.fn((lat1, lon1, lat2, lon2, unit) => 10.0)
}));

const renderWithRouter = (initialEntries = ['/schedule']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <ScheduleScreen />
        </MemoryRouter>
    );
};

describe('ScheduleScreen Performance Benchmark', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockUseUser.mockReturnValue({
            user: {
                publicMetadata: {
                    role: 'technician'
                }
            }
        });
        useSettings.mockReturnValue({
            employees: [],
            isSingleUserBusiness: false,
            settings: { workflow_distance_unit: 'mi' }
        });
    });

    it('should calculate distance unnecessarily on unrelated state updates (baseline)', async () => {
        const mockJobs = [
            {
                id: 'job1',
                description: 'Job 1',
                status: 'pending',
                scheduled_at: new Date().toISOString(),
                location: 'Loc 1',
                latitude: 10,
                longitude: 10
            },
            {
                id: 'job2',
                description: 'Job 2',
                status: 'pending',
                scheduled_at: new Date().toISOString(),
                location: 'Loc 2',
                latitude: 11,
                longitude: 11
            },
            {
                id: 'job3',
                description: 'Job 3',
                status: 'pending',
                scheduled_at: new Date().toISOString(),
                location: 'Loc 3',
                latitude: 12,
                longitude: 12
            }
        ];

        // Setup API to return jobs
        api.listJobs.mockResolvedValue([{ jobs: mockJobs }]);

        renderWithRouter();

        // Wait for jobs to be displayed
        await waitFor(() => {
            expect(screen.getByText('Job 1')).toBeInTheDocument();
            expect(screen.getByText('Job 2')).toBeInTheDocument();
            expect(screen.getByText('Job 3')).toBeInTheDocument();
        });

        // Initial render(s).
        // 3 jobs. Job 1 has no prev. Job 2 (1->2). Job 3 (2->3).
        // So 2 calculations per render.
        // There might be initial render (loading) then data loaded render.
        // Let's check call count.
        const initialCallCount = distanceUtils.calculateDistance.mock.calls.length;
        console.log('Initial call count:', initialCallCount);
        expect(initialCallCount).toBeGreaterThan(0);

        // Now trigger a re-render that does not affect jobs.
        // Clicking "Next" (ChevronRight) changes viewDate but not selectedDate, so no new API call.
        const nextButton = screen.getByText('chevron_right');

        await act(async () => {
            fireEvent.click(nextButton);
        });

        // API should NOT have been called again for jobs (except maybe unscheduled?)
        // The fetchJobs depends on currentFullDate. selectedDate didn't change.
        // So listJobs should be called once (initial).
        // Wait, if unscheduled jobs are fetched separately? listJobs is called twice initially (scheduled + unscheduled).

        // Check if calculateDistance was called again.
        const finalCallCount = distanceUtils.calculateDistance.mock.calls.length;
        console.log('Final call count:', finalCallCount);

        // OPTIMIZATION: It should NOT have increased.
        expect(finalCallCount).toBe(initialCallCount);
    });
});
