import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddRequestCard from './AddRequestCard';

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

describe('AddRequestCard', () => {
    const mockData = {
        customer_name: 'John Doe',
        description: 'New Lead Request',
        location: '123 Main St',
        expected_value: 200,
        urgency: 'High'
    };
    const mockOnExecute = vi.fn();

    it('renders draft state correctly', () => {
        render(<AddRequestCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('New Request')).toBeInTheDocument();
        expect(screen.getByText('Draft')).toBeInTheDocument();
        expect(screen.getByText('Create Request')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('123 Main St')).toBeInTheDocument();
    });

    it('renders confirmed state correctly', () => {
        render(<AddRequestCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getByText('Creating...')).toBeInTheDocument();
        expect(screen.getByText('Request Created')).toBeInTheDocument();
        
        const confirmButton = screen.getByText('Request Created').closest('button');
        expect(confirmButton).toBeDisabled();
    });

    it('calls onExecute when create button is clicked', () => {
        render(<AddRequestCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const createButton = screen.getByText('Create Request').closest('button');
        fireEvent.click(createButton);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AddRequestTool', expect.objectContaining({
            customer_name: 'John Doe',
            description: 'New Lead Request',
            location: '123 Main St',
            urgency: 'High',
            expected_value: 200
        }));
    });

    it('adds and removes line items', async () => {
        render(<AddRequestCard tool="AddRequestTool" data={mockData} onExecute={mockOnExecute} />);
        
        const addBtn = screen.getByText(/Add Item/i);
        fireEvent.click(addBtn);
        
        // Should have 1 item now (since initial was empty)
        expect(screen.getByText('New Item')).toBeInTheDocument();
        
        // Update price: first click to enter edit mode
        const priceDisplays = screen.getAllByText(/^[0\.]+$/);
        // The first one should be the unit price (in EditableField), second is expected total
        fireEvent.click(priceDisplays[0]);
        
        let priceInput;
        await waitFor(() => {
            priceInput = screen.getByDisplayValue('0');
        });
        fireEvent.change(priceInput, { target: { value: '50' } });
        fireEvent.blur(priceInput);
        
        // Total should update
        expect(screen.getByText('$50.00')).toBeInTheDocument();
        
        // Expected value should also update (rendered as div with text '50')
        // There are two '50's: one in unit price, one in Est. Value
        const totalDisplays = screen.getAllByText('50');
        expect(totalDisplays.length).toBe(2);

        // Remove item
        const closeBtn = screen.getByText('close');
        fireEvent.click(closeBtn);
        
        expect(screen.queryByText('New Item')).not.toBeInTheDocument();
    });

    it('handles urgency change', () => {
        render(<AddRequestCard data={mockData} onExecute={mockOnExecute} />);
        
        const lowBtn = screen.getByText('Low');
        fireEvent.click(lowBtn);
        
        const createButton = screen.getByText('Create Request').closest('button');
        fireEvent.click(createButton);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AddRequestTool', expect.objectContaining({
            urgency: 'Low'
        }));
    });
});
