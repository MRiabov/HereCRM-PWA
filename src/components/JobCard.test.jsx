import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import JobCard from './JobCard';
import React from 'react';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
}));

// Mock JobTimer to avoid timer logic in tests
vi.mock('./JobTimer', () => ({
    default: ({ status }) => <div data-testid="job-timer">{status}</div>
}));

describe('JobCard', () => {
    const mockJob = {
        id: 1,
        description: 'Test Job',
        status: 'PENDING',
        scheduled_at: '2023-10-27T10:00:00',
        customer: { name: 'John Doe' },
        location: '123 Test St',
        employee: { name: 'Tech 1' }
    };

    it('renders job details correctly', () => {
        render(<JobCard job={mockJob} />);

        expect(screen.getByText('Test Job')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('123 Test St')).toBeInTheDocument();
        expect(screen.getByText('10:00')).toBeInTheDocument();
    });

    it('renders Start Job button when pending', () => {
        const onStart = vi.fn();
        render(<JobCard job={mockJob} onStart={onStart} />);

        const startBtn = screen.getByText('Start Job');
        fireEvent.click(startBtn);
        expect(onStart).toHaveBeenCalledWith(1);
    });

    it('renders Finish/Pause buttons when in progress', () => {
        const activeJob = { ...mockJob, status: 'IN_PROGRESS' };
        const onPause = vi.fn();
        const onComplete = vi.fn();

        render(<JobCard job={activeJob} onPause={onPause} onComplete={onComplete} />);

        expect(screen.getByText('Finish Job')).toBeInTheDocument();
        expect(screen.getByText('Pause')).toBeInTheDocument();
        expect(screen.getByTestId('job-timer')).toHaveTextContent('IN_PROGRESS');
    });

    it('navigates to edit on click', () => {
        render(<JobCard job={mockJob} />);

        // Find the card container (it has onClick)
        // Since we don't have a testId on the container, we can click the description text which bubbles up
        fireEvent.click(screen.getByText('Test Job'));

        expect(mockNavigate).toHaveBeenCalledWith('/jobs/1/edit');
    });

    it('renders distance info if provided', () => {
         render(<JobCard job={mockJob} distanceInfo="5.2" unit="km" />);
         expect(screen.getByText('5.2 km travel · Get Directions')).toBeInTheDocument();
    });
});
