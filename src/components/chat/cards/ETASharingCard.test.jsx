import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import ETASharingCard from './ETASharingCard';

describe('ETASharingCard', () => {
    const mockData = {
        technicianName: 'Marcus',
        jobId: '201',
        etaMinutes: 15,
        arrivalTime: '9:15 AM'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly', () => {
        render(<ETASharingCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText(/Active Trip/i)).toBeInTheDocument();
        expect(screen.getByText('Marcus')).toBeInTheDocument();
        expect(screen.getByText('15')).toBeInTheDocument();
    });

    it('calls onExecute with ShareETATool when Share button is clicked', () => {
        render(<ETASharingCard data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText('Share ETA with Customer'));
        expect(mockOnExecute).toHaveBeenCalledWith('ShareETATool', expect.objectContaining({
            technicianName: 'Marcus',
            etaMinutes: 15
        }));
    });
});
