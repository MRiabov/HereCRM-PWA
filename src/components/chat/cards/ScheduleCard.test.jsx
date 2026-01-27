import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ScheduleCard from './ScheduleCard';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('ScheduleCard', () => {
    const mockData = {
        date: '2026-01-27',
        jobs: [
            { 
                id: 'job-1',
                time: '9:00 AM', 
                title: 'Test Job 1', 
                employee: 'Tech 1', 
                address: '123 Test St',
                status: 'scheduled'
            }
        ]
    };
    const mockOnExecute = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders schedule date and jobs correctly', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Tuesday, Jan 27')).toBeInTheDocument();
        expect(screen.getByText('Test Job 1')).toBeInTheDocument();
        expect(screen.getByText('Tech 1')).toBeInTheDocument();
        expect(screen.getByText('123 Test St')).toBeInTheDocument();
    });

    it('navigates to job edit screen when View button is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        const viewButton = screen.getByText('View');
        fireEvent.click(viewButton);
        
        expect(mockNavigate).toHaveBeenCalledWith('/jobs/job-1/edit');
    });

    it('renders fallback data when no jobs are provided', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={{}} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('AC Maintenance')).toBeInTheDocument();
        expect(screen.getByText('Furnace Repair')).toBeInTheDocument();
    });

    it('calls onExecute when Optimize Route button is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        const optimizeButton = screen.getByText('Optimize Route');
        fireEvent.click(optimizeButton);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AutorouteTool', { date: '2026-01-27' });
    });
});
