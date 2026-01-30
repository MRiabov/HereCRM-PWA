import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AssignJobCard from './AssignJobCard';
import { SettingsContext } from '../../../context/SettingsContext';

// Mock SettingsContext
const mockSettingsContext = {
    employees: [
        { id: '1', name: 'Technician A' },
        { id: '2', name: 'Technician B' }
    ]
};

const renderWithContext = (component) => {
    return render(
        <SettingsContext.Provider value={mockSettingsContext}>
            {component}
        </SettingsContext.Provider>
    );
};

describe('AssignJobCard', () => {
    const mockData = {
        job_id: '123',
        customer_name: 'Jane Doe',
        service: 'Repair',
        address: '456 Oak Ave'
    };
    const mockOnExecute = vi.fn();

    it('renders job details and employee dropdown', () => {
        renderWithContext(<AssignJobCard data={mockData} onExecute={mockOnExecute} />);

        expect(screen.getByText('Jane Doe')).toBeInTheDocument();
        expect(screen.getByText('Repair')).toBeInTheDocument();
        expect(screen.getByText('Select a technician...')).toBeInTheDocument();
        expect(screen.getByText('Technician A')).toBeInTheDocument();
    });

    it('calls onExecute with selected employee when assigned', () => {
        renderWithContext(<AssignJobCard data={mockData} onExecute={mockOnExecute} />);

        const select = screen.getByRole('combobox');
        fireEvent.change(select, { target: { value: '1' } });

        // Find button by role and name because getByText might be ambiguous with span/icon
        const button = screen.getByRole('button', { name: /Confirm Assignment/i });
        fireEvent.click(button);

        expect(mockOnExecute).toHaveBeenCalledWith('AssignJobTool', {
            job_id: '123',
            employee_id: '1',
            ...mockData
        });
    });

    it('disables button when no employee selected', () => {
        renderWithContext(<AssignJobCard data={mockData} onExecute={mockOnExecute} />);

        const button = screen.getByRole('button', { name: /Confirm Assignment/i });
        expect(button).toBeDisabled();
    });
});
