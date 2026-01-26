import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddJobCard from './AddJobCard';

describe('AddJobCard', () => {
    const mockData = {
        customer_name: 'John Doe',
        description: 'Fix AC',
        location: '123 Main St',
        price: 150
    };
    const mockOnExecute = vi.fn();

    it('renders draft state correctly', () => {
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('New Job Draft')).toBeInTheDocument();
        expect(screen.getByText('Confirm & Create Job')).toBeInTheDocument();
        expect(screen.getByText('Edit')).toBeInTheDocument();
    });

    it('renders confirmed state correctly', () => {
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getByText('Job Confirmed')).toBeInTheDocument();
        expect(screen.getByText('Confirmed')).toBeInTheDocument();
        expect(screen.queryByText('Edit')).not.toBeInTheDocument();
        
        // Check if confirm button is disabled
        const confirmButton = screen.getByText('Confirmed').closest('button');
        expect(confirmButton).toBeDisabled();
    });

    it('calls onExecute when confirm button is clicked', () => {
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const confirmButton = screen.getByText('Confirm & Create Job').closest('button');
        fireEvent.click(confirmButton);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AddJobTool', expect.objectContaining({
            customer_name: 'John Doe',
            description: 'Fix AC',
            location: '123 Main St',
            price: 150
        }));
    });
});
