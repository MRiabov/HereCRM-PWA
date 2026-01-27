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

describe('ScheduleCard', () => {
    const mockData = {
        date: '2026-01-27',
        jobs: [
            { id: '101', time: '9:00 AM', title: 'Test Job', employee: 'Alice', address: '123 St' }
        ]
    };
    const mockOnExecute = vi.fn();

    it('renders correctly', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Test Job')).toBeInTheDocument();
        expect(screen.getByText('Alice')).toBeInTheDocument();
    });

    it('navigates to job edit when View is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByText('View'));
        expect(mockNavigate).toHaveBeenCalledWith('/jobs/101/edit');
    });

    it('calls onExecute with AutorouteTool when Optimize Route is clicked', () => {
        render(
            <BrowserRouter>
                <ScheduleCard data={mockData} onExecute={mockOnExecute} />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByText('Optimize Route'));
        expect(mockOnExecute).toHaveBeenCalledWith('AutorouteTool', expect.objectContaining({
            date: '2026-01-27'
        }));
    });
});
