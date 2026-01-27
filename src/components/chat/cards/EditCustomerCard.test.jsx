import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import EditCustomerCard from './EditCustomerCard';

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

describe('EditCustomerCard', () => {
    const mockData = {
        query: 'John Doe',
        name: 'John Doe',
        phone: '555-0100',
        location: '123 Main St',
        details: 'Prefers morning appointments'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with data', () => {
        render(<EditCustomerCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('Edit Customer')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('555-0100')).toBeInTheDocument();
        expect(screen.getByText('123 Main St')).toBeInTheDocument();
    });

    it('shows AddressAutocomplete when location is clicked', () => {
        render(<EditCustomerCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const locationDisplay = screen.getByText('123 Main St');
        fireEvent.click(locationDisplay);
        
        expect(screen.getByTestId('address-autocomplete')).toBeInTheDocument();
    });

    it('calls onExecute with EditCustomerTool when Save button is clicked', () => {
        render(<EditCustomerCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Save Changes').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('EditCustomerTool', expect.objectContaining({
            name: 'John Doe',
            phone: '555-0100',
            location: '123 Main St'
        }));
    });

    it('renders confirmed state correctly', () => {
        render(<EditCustomerCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getAllByText(/Changes Saved/i).length).toBeGreaterThan(0);
        expect(screen.queryByText('Save Changes')).not.toBeInTheDocument();
    });
});
