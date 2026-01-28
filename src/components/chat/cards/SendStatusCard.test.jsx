import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import SendStatusCard from './SendStatusCard';

describe('SendStatusCard', () => {
    const mockData = {
        customer_name: 'Margaret Ann',
        customer_phone: '+1 555-0123',
        query: 'Margaret'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with initial data', () => {
        render(<SendStatusCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText(/Send Status Update/i)).toBeInTheDocument();
        expect(screen.getByText('Margaret Ann')).toBeInTheDocument();
        expect(screen.getByText('+1 555-0123')).toBeInTheDocument();
        expect(screen.getByText('30 mins')).toBeInTheDocument();
    });

    it('updates selected template and calls onExecute correctly', () => {
        render(<SendStatusCard data={mockData} onExecute={mockOnExecute} />);
        
        // Change template to "Running late"
        fireEvent.click(screen.getByText('Running late'));
        
        // Change ETA to 45 (slider)
        const slider = screen.getByRole('slider');
        fireEvent.change(slider, { target: { value: '45' } });
        
        expect(screen.getByText('45 mins')).toBeInTheDocument();
        
        // Click Send
        fireEvent.click(screen.getByText('Send Update'));
        
        expect(mockOnExecute).toHaveBeenCalledWith('SendStatusTool', expect.objectContaining({
            status_type: 'running_late',
            message_content: 'Running 45 mins late'
        }));
    });

    it('handles "Job Finished" template correctly', () => {
        render(<SendStatusCard data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText('Job Finished'));
        
        // ETA slider should be hidden
        expect(screen.queryByText(/ETA \(Minutes\)/i)).not.toBeInTheDocument();
        
        fireEvent.click(screen.getByText('Send Update'));
        
        expect(mockOnExecute).toHaveBeenCalledWith('SendStatusTool', expect.objectContaining({
            status_type: 'finish_job',
            message_content: 'Job finished!'
        }));
    });

    it('disables interactions when isExecuted is true', () => {
        render(<SendStatusCard data={mockData} onExecute={mockOnExecute} isExecuted={true} />);
        
        expect(screen.getByText('Update Sent')).toBeDisabled();
        expect(screen.getByRole('slider')).toBeDisabled();
    });
});
