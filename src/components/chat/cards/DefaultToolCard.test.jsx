import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import DefaultToolCard from './DefaultToolCard';

describe('DefaultToolCard', () => {
    const mockData = { foo: 'bar' };
    const mockOnExecute = vi.fn();

    it('renders correctly', () => {
        render(<DefaultToolCard tool="TestTool" data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getAllByText(/Test/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/TestTool/i).length).toBeGreaterThan(0);
    });

    it('calls onExecute when Execute button is clicked', () => {
        render(<DefaultToolCard tool="TestTool" data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText(/Execute Test/i));
        expect(mockOnExecute).toHaveBeenCalledWith('TestTool', mockData);
    });
});
