import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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

describe('ScheduleScreen Performance', () => {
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

    it('should not re-fetch all jobs when starting a job', async () => {
        const mockJobs = [
            {
                id: 'job1',
                description: 'Pending Job',
                status: 'pending',
                scheduled_at: new Date().toISOString(),
                location: '123 Test St',
                customer: { name: 'Test Customer' }
            }
        ];

        // Initial load
        api.listJobs.mockResolvedValue([{ jobs: mockJobs }]);
        // Update returns updated fields
        api.updateJob.mockResolvedValue({ status: 'in_progress', begun_at: new Date().toISOString() });

        renderWithRouter();

        await waitFor(() => {
            expect(screen.getByText('Pending Job')).toBeInTheDocument();
        });

        // Clear mock calls from initial render
        api.listJobs.mockClear();

        const startBtn = screen.getByText('Start Job');
        fireEvent.click(startBtn);

        await waitFor(() => {
            expect(api.updateJob).toHaveBeenCalledWith('job1', { status: 'in_progress' });
        });

        // Verify that listJobs is NOT called (optimization successful)
        expect(api.listJobs).not.toHaveBeenCalled();
    });
});
