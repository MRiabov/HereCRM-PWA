import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import FinishJobCard from './FinishJobCard';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('FinishJobCard', () => {
    const mockData = {
        completedJobId: '101',
        nextJobId: '102',
        nextJobTitle: 'Next Job',
        nextJobTime: '10:00 AM',
        nextJobAddress: '123 Test St',
        customerPhone: '555-1234'
    };

    it('renders correctly with next job info', () => {
        render(
            <BrowserRouter>
                <FinishJobCard data={mockData} />
            </BrowserRouter>
        );
        
        expect(screen.getByText(/Job #101 marked as complete/i)).toBeInTheDocument();
        expect(screen.getByText('Next Job')).toBeInTheDocument();
        expect(screen.getByText('10:00 AM')).toBeInTheDocument();
    });

    it('navigates to job details when View Details is clicked', () => {
        render(
            <BrowserRouter>
                <FinishJobCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText(/View Details/i);
        fireEvent.click(button);
        
        expect(mockNavigate).toHaveBeenCalledWith('/jobs/102/edit');
    });

    it('opens google maps when Navigation is clicked', () => {
        const spy = vi.spyOn(window, 'open').mockImplementation(() => {});
        render(
            <BrowserRouter>
                <FinishJobCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText('Navigation');
        fireEvent.click(button);
        
        expect(spy).toHaveBeenCalledWith(expect.stringContaining('google.com/maps'), '_blank');
        spy.mockRestore();
    });
});
