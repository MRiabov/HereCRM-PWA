import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddExpenseCard from './AddExpenseCard';

describe('AddExpenseCard', () => {
    const mockData = {
        category: 'Supplies',
        amount: 50.5,
        description: 'New drill bits',
        date: 'Jan 27'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with data', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('Expense Recorded')).toBeInTheDocument();
        expect(screen.getByText('Supplies')).toBeInTheDocument();
        expect(screen.getByText('50.50')).toBeInTheDocument();
    });

    it('calls onExecute with AttachReceiptTool when Attach Receipt button is clicked', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Attach Receipt').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AttachReceiptTool', expect.objectContaining({
            category: 'Supplies',
            amount: 50.5
        }));
    });

    it('calls onExecute with Save when Save button is clicked', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Save').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('AddExpenseTool', expect.objectContaining({
            category: 'Supplies',
            amount: 50.5
        }));
    });

    it('calls onExecute with UndoTool when Undo button is clicked', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Undo').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('UndoTool', expect.objectContaining({
            tool: 'AddExpenseTool'
        }));
    });

    it('renders confirmed state correctly', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getByText('Expense Confirmed')).toBeInTheDocument();
        expect(screen.getByText('Confirmed')).toBeInTheDocument();
        expect(screen.queryByText('Save')).not.toBeInTheDocument();
    });
});
