import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddJobCard from './AddJobCard';

// Mock AddressAutocomplete
vi.mock('../../AddressAutocomplete', () => ({
    default: ({ value, onChange, onSelect }) => (
        <input 
            data-testid="address-autocomplete"
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            onBlur={() => onSelect({ formatted: value })}
        />
    )
}));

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

    it('formats ISO time for datetime-local input', () => {
        const mockData = {
            customer_name: 'John Doe',
            location: '123 Main St',
            iso_time: '2023-10-27T10:00:00.000Z'
        };
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} />);

        // Note: The display format depends on locale, which might vary in test env.
        // But usually "Oct 27, 2023" is standard for en-US.
        const dateDisplay = screen.getByText(/Oct 27, 2023/i);
        expect(dateDisplay).toBeInTheDocument();

        fireEvent.click(dateDisplay);

        const input = screen.getByPlaceholderText('Schedule Time...');
        expect(input).toBeInTheDocument();
        expect(input.type).toBe('datetime-local');

        // Let's check if it contains 2023-10-27T
        expect(input.value).toContain('2023-10-27T');
    });

    it('handles updates to scheduledStart', () => {
        const mockData = {
            customer_name: 'John Doe',
            location: '123 Main St'
        };
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} />);

        const placeholder = screen.getByText('Schedule Time...');
        fireEvent.click(placeholder);

        const input = screen.getByPlaceholderText('Schedule Time...');
        fireEvent.change(input, { target: { value: '2023-11-01T14:30' } });
        fireEvent.blur(input);

        // Display should update
        expect(screen.getByText(/Nov 1, 2023/i)).toBeInTheDocument();

        // Execute should send the value
        const confirmButton = screen.getByText('Confirm & Create Job').closest('button');
        fireEvent.click(confirmButton);

        expect(mockOnExecute).toHaveBeenCalledWith('AddJobTool', expect.objectContaining({
            time: '2023-11-01T14:30'
        }));
    });

    it('disables confirm button and shows error when location is missing', () => {
        const mockDataNoLoc = {
            customer_name: 'John Doe',
            description: 'Fix AC',
            location: 'Address not specified',
            price: 150
        };
        render(<AddJobCard data={mockDataNoLoc} onExecute={mockOnExecute} />);
        
        const confirmButton = screen.getByText('Confirm & Create Job').closest('button');
        expect(confirmButton).toBeDisabled();
        expect(screen.getByText(/Location is required/i)).toBeInTheDocument();
    });

    it('updates location when AddressAutocomplete triggers onSelect', () => {
        render(<AddJobCard data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText('123 Main St'));
        const input = screen.getByTestId('address-autocomplete');
        
        fireEvent.change(input, { target: { value: '456 New St' } });
        fireEvent.blur(input); // Triggers onSelect in our mock
        
        expect(screen.getByText('456 New St')).toBeInTheDocument();
        expect(screen.queryByTestId('address-autocomplete')).not.toBeInTheDocument();
    });
});
