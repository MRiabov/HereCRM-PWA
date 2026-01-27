import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EditableField from './EditableField';

const TestWrapper = ({ initialValue = "Test Value" }) => {
    const [val, setVal] = useState(initialValue);
    return <EditableField value={val} onChange={setVal} />;
};

describe('EditableField', () => {
    it('renders initial value correctly', () => {
        render(<TestWrapper />);
        expect(screen.getByText('Test Value')).toBeInTheDocument();
    });

    it('enters edit mode on click', () => {
        render(<TestWrapper />);
        fireEvent.click(screen.getByText('Test Value'));
        expect(screen.getByDisplayValue('Test Value')).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toHaveFocus();
    });

    it('enters edit mode on Enter key', () => {
        render(<TestWrapper />);
        const displayElement = screen.getByText('Test Value');
        fireEvent.keyDown(displayElement, { key: 'Enter', code: 'Enter' });
        expect(screen.getByDisplayValue('Test Value')).toBeInTheDocument();
    });

    it('enters edit mode on Space key', () => {
        render(<TestWrapper />);
        const displayElement = screen.getByText('Test Value');
        fireEvent.keyDown(displayElement, { key: ' ', code: 'Space' });
        expect(screen.getByDisplayValue('Test Value')).toBeInTheDocument();
    });

    it('updates value on blur', () => {
        render(<TestWrapper initialValue="Old Value" />);

        // Enter edit mode
        fireEvent.click(screen.getByText('Old Value'));

        // Change value
        const input = screen.getByDisplayValue('Old Value');
        fireEvent.change(input, { target: { value: 'New Value' } });

        // Blur
        fireEvent.blur(input);

        expect(screen.getByText('New Value')).toBeInTheDocument();
    });

    it('updates value on Enter in input', () => {
        render(<TestWrapper initialValue="Old Value" />);

        // Enter edit mode
        fireEvent.click(screen.getByText('Old Value'));

        // Change value
        const input = screen.getByDisplayValue('Old Value');
        fireEvent.change(input, { target: { value: 'New Value' } });

        // Press Enter
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

        expect(screen.getByText('New Value')).toBeInTheDocument();
    });

    it('cancels edit on Escape key', () => {
        render(<TestWrapper initialValue="Old Value" />);

        // Enter edit mode
        fireEvent.click(screen.getByText('Old Value'));

        // Change value
        const input = screen.getByDisplayValue('Old Value');
        fireEvent.change(input, { target: { value: 'New Value' } });

        // Press Escape
        fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });

        // Should revert to old value
        expect(screen.getByText('Old Value')).toBeInTheDocument();
        expect(screen.queryByDisplayValue('New Value')).not.toBeInTheDocument();
    });

    it('has accessible attributes', () => {
        render(<TestWrapper initialValue="Accessible Value" />);
        const element = screen.getByText('Accessible Value');
        expect(element).toHaveAttribute('role', 'button');
        expect(element).toHaveAttribute('tabIndex', '0');
    });
});
