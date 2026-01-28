
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CheckOutCard from './CheckOutCard';

describe('CheckOutCard', () => {
    const mockData = {
        tool: 'CheckOutTool',
        duration: '8h 15m',
        verified: true,
        end_time: new Date().toISOString(),
        jobs: [
            {
                id: 101,
                description: 'AC Repair',
                customer_name: 'Mrs. Gable',
                location: 'Springfield',
                duration_seconds: 9000 // 2.5h
            },
            {
                id: 102,
                description: 'Maintenance',
                customer_name: 'City Hospital',
                location: 'Downtown',
                duration_seconds: 14400 // 4h
            }
        ]
    };

    it('renders shift summary correctly', () => {
        render(<CheckOutCard data={mockData} />);
        
        expect(screen.getByText('Total: 8h 15m')).toBeInTheDocument();
        expect(screen.getByText('Location Verified')).toBeInTheDocument();
        expect(screen.getByText('2 Jobs Total')).toBeInTheDocument();
    });

    it('renders job components correctly', () => {
        render(<CheckOutCard data={mockData} />);
        
        expect(screen.getByText('AC Repair')).toBeInTheDocument();
        expect(screen.getByText('Mrs. Gable • Springfield')).toBeInTheDocument();
        expect(screen.getByText('2.5h')).toBeInTheDocument();
        
        expect(screen.getByText('Maintenance')).toBeInTheDocument();
        expect(screen.getByText('City Hospital • Downtown')).toBeInTheDocument();
        expect(screen.getByText('4h')).toBeInTheDocument();
    });

    it('handles notes input and submission', () => {
        const onExecuteMock = vi.fn();
        render(<CheckOutCard data={mockData} onExecute={onExecuteMock} />);
        
        const notesInput = screen.getByPlaceholderText('Any vehicle issues or follow-ups needed?');
        fireEvent.change(notesInput, { target: { value: 'Van needs oil change' } });
        
        const submitButton = screen.getByText('Submit Timesheet');
        fireEvent.click(submitButton);
        
        expect(onExecuteMock).toHaveBeenCalledWith('CheckOutTool', {
            ...mockData,
            notes: 'Van needs oil change'
        });
    });

    it('renders in executed state', () => {
        const executedData = { ...mockData, notes: 'Saved note' };
        render(<CheckOutCard data={executedData} isExecuted={true} />);
        
        expect(screen.getByText('Shift Submitted')).toBeInTheDocument();
        expect(screen.queryByText('Submit Timesheet')).not.toBeInTheDocument();
        expect(screen.getByText('Saved note')).toBeInTheDocument();
        expect(screen.queryByPlaceholderText('Any vehicle issues or follow-ups needed?')).not.toBeInTheDocument();
    });

    it('renders empty state when no jobs', () => {
        const emptyData = { ...mockData, jobs: [] };
        render(<CheckOutCard data={emptyData} />);
        
        expect(screen.getByText('0 Jobs Total')).toBeInTheDocument();
        expect(screen.getByText('No jobs completed this shift.')).toBeInTheDocument();
    });
});
