import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ScheduleScreen from './ScheduleScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';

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

// Mock ScheduledJobItem to verify render counts
const mockJobItemRender = vi.fn();
vi.mock('../components/ScheduledJobItem', async () => {
    const React = await import('react');
    const MockComponent = (props) => {
        mockJobItemRender(props);
        return <div data-testid="job-item">{props.job.description}</div>;
    };
    // Important: We mock it as a memoized component.
    // If ScheduleScreen passes stable props, this component function should NOT run again.
    return {
        default: React.memo(MockComponent)
    };
});

// Mock Material Icons
vi.mock('@mui/icons-material', () => ({
    CalendarToday: () => <div data-testid="calendar-icon" />,
    ChevronLeft: () => <div data-testid="prev-icon" />,
    ChevronRight: () => <div data-testid="next-icon" />,
    LocationOn: () => <div data-testid="location-icon" />,
    PlayArrow: () => <div data-testid="play-icon" />,
    Edit: () => <div data-testid="edit-icon" />,
    Check: () => <div data-testid="check-icon" />
}));

const renderWithRouter = (initialEntries = ['/schedule']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <ScheduleScreen />
        </MemoryRouter>
    );
};

describe('ScheduleScreen Optimization', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockJobItemRender.mockClear();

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

    it('should not re-render JobItems when view date changes (props are stable)', async () => {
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
            }
        ];

        // Setup API to return jobs
        api.listJobs.mockResolvedValue([{ jobs: mockJobs }]);

        renderWithRouter();

        // Wait for jobs to be displayed
        await waitFor(() => {
            expect(screen.getByText('Job 1')).toBeInTheDocument();
        });

        const initialRenderCount = mockJobItemRender.mock.calls.length;
        // Should be 2 (one for each job)
        expect(initialRenderCount).toBe(2);

        // Now trigger a re-render that does not affect jobs.
        // Clicking "Next" (ChevronRight) changes viewDate but not selectedDate.
        const nextButton = screen.getByText('chevron_right');

        await act(async () => {
            fireEvent.click(nextButton);
        });

        // The mock should NOT have been called again because props should be stable
        const finalRenderCount = mockJobItemRender.mock.calls.length;
        expect(finalRenderCount).toBe(initialRenderCount);
    });
});
