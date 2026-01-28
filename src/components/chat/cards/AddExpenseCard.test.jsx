import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AddExpenseCard from './AddExpenseCard';
import { api } from '../../../services/api';

// Mock the API
vi.mock('../../../services/api', () => ({
    api: {
        listJobs: vi.fn(),
        getJob: vi.fn()
    }
}));

describe('AddExpenseCard', () => {
    const mockData = {
        category: 'Supplies',
        amount: 50.5,
        description: 'New drill bits',
        date: 'Jan 27',
        id: '123'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with data', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        expect(screen.getByText('Expense Summary')).toBeInTheDocument();
        // The value is in a div initially (EditableField behavior)
        expect(screen.getByText('Supplies')).toBeInTheDocument(); 
        expect(screen.getByText('50.50')).toBeInTheDocument();
        expect(screen.getByText('Draft')).toBeInTheDocument();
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

    it('calls onExecute with AddExpenseTool when Confirm Expense button is clicked', () => {
        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const button = screen.getByText('Confirm Expense').closest('button');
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
        
        expect(screen.getByText('Expense Summary')).toBeInTheDocument();
        expect(screen.getByText('Logged')).toBeInTheDocument();
        expect(screen.queryByText('Confirm Expense')).not.toBeInTheDocument();
        expect(screen.getByText('Receipt Attached')).toBeInTheDocument();
        // Action buttons should be hidden
        expect(screen.queryByText('Undo')).not.toBeInTheDocument();
    });
    
    it('performs job search', async () => {
        // Mock returning a group with jobs
        api.listJobs.mockResolvedValue([
            { 
                date: '2023-10-10', 
                jobs: [
                    { id: 101, title: 'Office Cleaning', customer: { name: 'Acme Corp' }, date: '2023-10-10' }
                ] 
            }
        ]);

        render(<AddExpenseCard data={mockData} onExecute={mockOnExecute} isExecuted={false} />);
        
        const searchInput = screen.getByPlaceholderText('Search jobs or customer name...');
        fireEvent.change(searchInput, { target: { value: 'Office' } });
        fireEvent.focus(searchInput);

        // Wait for debounce and api call
        await waitFor(() => {
            expect(api.listJobs).toHaveBeenCalledWith({ search: 'Office' });
        }, { timeout: 1000 });

        expect(await screen.findByText(/Office Cleaning/)).toBeInTheDocument();
    });
});
