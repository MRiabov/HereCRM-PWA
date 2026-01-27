import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ScheduleCard from './ScheduleCard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

vi.mock('../../../context/SettingsContext', () => ({
    useSettings: vi.fn(() => ({ isSingleUserBusiness: false }))
}));

describe('ScheduleCard', () => {
    const mockDataStandard = {
        date: '2026-01-27',
        jobs: [
            { id: '101', time: '9:00 AM', title: 'Standard Job', employee: 'Alice', address: '123 St' }
        ]
    };

    const mockDataGrouped = {
        date: '2026-01-27',
        employees: [
            {
                name: 'Bob',
                jobs: [
                    { id: '201', scheduled_at: '2026-01-27T10:30:00', description: 'Grouped Job 1', location: '456 Ave' }
                ]
            },
            {
                name: 'Charlie',
                jobs: [
                    { id: '202', scheduled_at: '2026-01-27T14:00:00', description: 'Grouped Job 2', location: '789 Blvd' }
                ]
            }
        ]
    };

    const mockOnExecute = vi.fn();

    it('renders standard jobs array correctly', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockDataStandard} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Standard Job')).toBeInTheDocument();
        expect(screen.getByText('Alice')).toBeInTheDocument();
    });

    it('renders grouped employee jobs correctly (flattening)', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockDataGrouped} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Grouped Job 1')).toBeInTheDocument();
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.getByText('Grouped Job 2')).toBeInTheDocument();
        expect(screen.getByText('Charlie')).toBeInTheDocument();
        
        // Check time formatting (10:30 AM and 2:00 PM)
        expect(screen.getByText('10:30')).toBeInTheDocument();
        expect(screen.getByText('AM')).toBeInTheDocument();
        expect(screen.getByText('2:00')).toBeInTheDocument();
        expect(screen.getByText('PM')).toBeInTheDocument();
    });

    it('renders empty state correctly', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={{ jobs: [] }} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('No jobs scheduled for this date.')).toBeInTheDocument();
    });

    it('navigates to job edit when View is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockDataStandard} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByText('View'));
        expect(mockNavigate).toHaveBeenCalledWith('/jobs/101/edit');
    });

    it('calls onExecute with AutorouteTool when Optimize Route is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockDataStandard} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByText('Optimize Route'));
        expect(mockOnExecute).toHaveBeenCalledWith('AutorouteTool', expect.objectContaining({
            date: '2026-01-27'
        }));
    });
});
