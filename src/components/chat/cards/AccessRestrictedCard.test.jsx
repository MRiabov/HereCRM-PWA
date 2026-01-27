import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import AccessRestrictedCard from './AccessRestrictedCard';

describe('AccessRestrictedCard', () => {
    const mockData = {
        role: 'Manager',
        message: 'You need manager permissions.'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly with data', () => {
        render(<AccessRestrictedCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText('Access Restricted')).toBeInTheDocument();
        expect(screen.getByText('Manager')).toBeInTheDocument();
        expect(screen.getByText(/Only the/i)).toBeInTheDocument();
        expect(screen.getByText(/can perform this action/i)).toBeInTheDocument();
    });

    it('calls onExecute with ContactOwnerTool when Contact Owner button is clicked', () => {
        render(<AccessRestrictedCard data={mockData} onExecute={mockOnExecute} />);
        
        const button = screen.getByText('Contact Owner').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('ContactOwnerTool', expect.objectContaining({
            role: 'Manager'
        }));
    });

    it('calls onExecute with RequestAccessTool when Request Access button is clicked', () => {
        render(<AccessRestrictedCard data={mockData} onExecute={mockOnExecute} />);
        
        const button = screen.getByText('Request Access Permissions').closest('button');
        fireEvent.click(button);
        
        expect(mockOnExecute).toHaveBeenCalledWith('RequestAccessTool', expect.objectContaining({
            role: 'Manager'
        }));
    });
});
