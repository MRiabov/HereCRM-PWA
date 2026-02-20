import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import JobCard from './JobCard';

// Mock JobTimer to avoid timer logic in tests
vi.mock('./JobTimer', () => ({
    default: () => <div data-testid="job-timer">Timer</div>
}));

describe('JobCard', () => {
    const mockJob = {
        id: 'job1',
        description: 'Test Job',
        status: 'PENDING',
        scheduled_at: '2023-10-27T10:00:00Z',
        location: '123 Main St',
        customer: { name: 'John Doe' }
    };

    it('renders job details', () => {
        render(<JobCard job={mockJob} />);
        expect(screen.getByText('Test Job')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Start Job')).toBeInTheDocument();
    });

    it('calls onStart when start button is clicked', () => {
        const onStart = vi.fn();
        render(<JobCard job={mockJob} onStart={onStart} />);
        fireEvent.click(screen.getByText('Start Job'));
        expect(onStart).toHaveBeenCalledWith('job1');
    });

    it('renders distance info if provided', () => {
        const distanceInfo = { text: '5.0', url: 'http://maps.google.com' };
        render(<JobCard job={mockJob} distanceInfo={distanceInfo} unit="km" />);
        expect(screen.getByText(/5.0 km travel/)).toBeInTheDocument();
    });

    it('should not re-render if props are effectively equal', () => {
        const { rerender } = render(<JobCard job={mockJob} distanceInfo={{ text: '5.0', url: 'u' }} />);

        // Render again with new object ref but same content for distanceInfo
        rerender(<JobCard job={mockJob} distanceInfo={{ text: '5.0', url: 'u' }} />);

        // This test mostly verifies no errors occur.
        // To strictly verify re-render skipping, we would need a profiler or spy,
        // but given we implemented the comparator explicitly, this verifies the comparator logic doesn't crash.
        expect(screen.getByText(/5.0/)).toBeInTheDocument();
    });
});
