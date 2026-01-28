import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, vi, beforeEach } from 'vitest';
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

describe('ScheduleScreen Benchmark', () => {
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

    it('measures render time with many jobs when changing view date', async () => {
        // Create 2000 jobs
        const numJobs = 2000;
        const jobs = [];
        for (let i = 0; i < numJobs; i++) {
            jobs.push({
                id: `job${i}`,
                description: `Job ${i}`,
                status: 'pending',
                scheduled_at: new Date().toISOString(),
                // Random locations to ensure distance calculation runs
                latitude: 40.7128 + (i * 0.001),
                longitude: -74.0060 + (i * 0.001),
                location: `Location ${i}`,
                customer: { name: `Customer ${i}` }
            });
        }

        api.listJobs.mockResolvedValue([{ jobs }]);

        renderWithRouter();

        // Wait for jobs to load
        await screen.findByText(`Job ${numJobs - 1}`);

        const nextBtn = screen.getAllByRole('button').find(btn =>
            btn.querySelector('.material-icons-round')?.textContent === 'chevron_right'
        );

        const start = performance.now();

        // Trigger a re-render by changing view date.
        // This causes ScheduleScreen to re-render, effectively re-running the map loop
        // but skipping the fetchJobs effect (since selectedDate doesn't change).
        await act(async () => {
            fireEvent.click(nextBtn);
        });

        const end = performance.now();
        const duration = end - start;

        console.log(`BENCHMARK: Update time with ${numJobs} jobs: ${duration.toFixed(2)}ms`);
    }, 30000);
});
