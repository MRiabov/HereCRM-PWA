import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddLeadCard from './AddLeadCard';

// Mock AddressAutocomplete
vi.mock('../../AddressAutocomplete', () => ({
    default: ({ value, onChange, onSelect }) => (
        <input 
            data-testid="address-autocomplete" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            onBlur={() => onSelect({ formatted: value, city: 'Test City', country: 'Test Country' })}
        />
    )
}));

describe('AddLeadCard', () => {
    const mockData = {
        name: 'Jane Smith',
        phone: '555-0199',
        location: '456 Oak Ave',
        city: 'Springfield'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with data', () => {
        render(<AddLeadCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('New Lead Draft')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
        expect(screen.getByText('555-0199')).toBeInTheDocument();
    });

    it('shows AddressAutocomplete when location is clicked', () => {
        render(<AddLeadCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const locationDisplay = screen.getByText('456 Oak Ave');
        fireEvent.click(locationDisplay);
        
        expect(screen.getByTestId('address-autocomplete')).toBeInTheDocument();
    });

    it('calls onExecute with AddLeadTool when Confirm button is clicked', () => {
        render(<AddLeadCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Confirm & Save Lead').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AddLeadTool', expect.objectContaining({
            name: 'Jane Smith',
            phone: '555-0199'
        }));
    });

    it('renders confirmed state correctly', () => {
        render(<AddLeadCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getAllByText(/Lead Saved/i).length).toBeGreaterThan(0);
        expect(screen.queryByText('Confirm & Save Lead')).not.toBeInTheDocument();
    });
});
