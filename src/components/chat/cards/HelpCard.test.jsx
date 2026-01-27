import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import HelpCard from './HelpCard';

describe('HelpCard', () => {
    const mockData = {
        originalPrompt: 'add job',
        failureReason: 'was missing name',
        fixSuggestion: 'add job for John',
        tip: 'Try using full names'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly', () => {
        render(<HelpCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText(/Your prompt/i)).toBeInTheDocument();
        expect(screen.getByText(/"add job"/i)).toBeInTheDocument();
        expect(screen.getByText('add job for John')).toBeInTheDocument();
        expect(screen.getByText(/Tip: Try using full names/i)).toBeInTheDocument();
    });

    it('calls onExecute with RetryTool when Try Again is clicked', () => {
        render(<HelpCard data={mockData} onExecute={mockOnExecute} />);
        
        const button = screen.getByText('Try Again').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('RetryTool', expect.objectContaining({
            suggestion: 'add job for John'
        }));
    });
});
