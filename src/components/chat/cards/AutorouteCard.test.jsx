import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AutorouteCard from './AutorouteCard';

describe('AutorouteCard', () => {
    const mockData = {
        miles: 42,
        timeSaved: '1.5',
        jobsCount: 8
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with optimization preview', () => {
        render(<AutorouteCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText((content, element) => content.includes('Route Optimization Preview'))).toBeInTheDocument();
        expect(screen.getByText('42')).toBeInTheDocument();
        expect(screen.getByText('1.5')).toBeInTheDocument();
        expect(screen.getByText(/jobs/i)).toBeInTheDocument();
    });

    it('calls onExecute with ApplyAutorouteTool when Apply button is clicked', () => {
        render(<AutorouteCard data={mockData} onExecute={mockOnExecute} />);
        
        const button = screen.getByText(/Apply to Schedule/i).closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('ApplyAutorouteTool', expect.objectContaining({
            miles: 42,
            jobsCount: 8
        }));
    });

    it('calls onExecute with UndoTool when Cancel button is clicked', () => {
        render(<AutorouteCard data={mockData} onExecute={mockOnExecute} />);
        
        const button = screen.getByText('Cancel').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('UndoTool', expect.objectContaining({
            tool: 'AutorouteTool'
        }));
    });
});
