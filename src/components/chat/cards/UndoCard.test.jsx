import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import UndoCard from './UndoCard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('UndoCard', () => {
    const mockData = {
        jobId: '123',
        jobInfo: 'Test Item',
        action: 'restored'
    };

    it('renders correctly', () => {
        render(
            <BrowserRouter>
                <UndoCard data={mockData} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Action Reverted')).toBeInTheDocument();
        expect(screen.getByText(/123/i)).toBeInTheDocument();
        expect(screen.getByText(/Test Item/i)).toBeInTheDocument();
    });

    it('navigates to schedule when View Schedule is clicked', () => {
        render(
            <BrowserRouter>
                <UndoCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText('View Schedule');
        fireEvent.click(button);
        
        expect(mockNavigate).toHaveBeenCalledWith('/schedule');
    });

    it('hides the card when Dismiss is clicked', () => {
        render(
            <BrowserRouter>
                <UndoCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText('Dismiss');
        fireEvent.click(button);
        
        expect(screen.queryByText('Action Reverted')).not.toBeInTheDocument();
    });
});
