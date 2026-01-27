import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import UnscheduledJobs from '../components/UnscheduledJobs';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

const mockJobs = [
    {
        id: 1,
        description: 'Backlog Job 1',
        status: 'pending',
        estimated_duration: 60,
        customer: { name: 'Test Customer' },
        location: 'Cork, Ireland'
    }
];

describe('UnscheduledJobs Component', () => {
    it('renders null when no jobs', () => {
        const { container } = render(
            <MemoryRouter>
                <UnscheduledJobs jobs={[]} />
            </MemoryRouter>
        );
        expect(container.firstChild).toBeNull();
    });

    it('renders error message when error prop is provided', () => {
        render(
            <MemoryRouter>
                <UnscheduledJobs jobs={[]} error="Failed to fetch" />
            </MemoryRouter>
        );
        expect(screen.getByText('Failed to fetch')).toBeInTheDocument();
        expect(screen.getByText('Unscheduled Jobs')).toBeInTheDocument();
    });

    it('renders job cards correctly', () => {
        render(
            <MemoryRouter>
                <UnscheduledJobs jobs={mockJobs} />
            </MemoryRouter>
        );
        
        expect(screen.getByText('Backlog Job 1')).toBeInTheDocument();
        expect(screen.getByText('Test Customer')).toBeInTheDocument();
        expect(screen.getByText('Cork, Ireland')).toBeInTheDocument();
        expect(screen.getByText('60m')).toBeInTheDocument();
        expect(screen.getByText('1')).toBeInTheDocument(); // Count badge
    });

    it('navigates to job edit with scrollTo=booking when clicked', () => {
        render(
            <MemoryRouter>
                <UnscheduledJobs jobs={mockJobs} />
            </MemoryRouter>
        );
        
        const card = screen.getByText('Backlog Job 1').closest('div').parentElement;
        fireEvent.click(card);
        
        expect(mockNavigate).toHaveBeenCalledWith('/jobs/1/edit?scrollTo=booking');
    });

    it('navigates when Schedule Job button is clicked', () => {
        render(
            <MemoryRouter>
                <UnscheduledJobs jobs={mockJobs} />
            </MemoryRouter>
        );
        
        const btn = screen.getByText('Schedule Job');
        fireEvent.click(btn);
        
        // Button click bubbled to card or handled by button
        // In current implementation, card has onClick, button doesn't have its own but it's inside card
        expect(mockNavigate).toHaveBeenCalled();
    });
});
