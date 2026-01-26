import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import LogExpenseScreen from './LogExpenseScreen';
import { api } from '../services/api';

// Mock api
vi.mock('../services/api', () => ({
    api: {
        createExpense: vi.fn(),
        listJobs: vi.fn().mockResolvedValue([])
    }
}));

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('LogExpenseScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders form elements', () => {
        renderWithRouter(<LogExpenseScreen />);
        expect(screen.getByText('Log Expense')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Vendor Name')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument();
        expect(screen.getByText('Snap Receipt')).toBeInTheDocument();
    });

    it('updates inputs on change', () => {
        renderWithRouter(<LogExpenseScreen />);
        
        const vendorInput = screen.getByPlaceholderText('Vendor Name');
        fireEvent.change(vendorInput, { target: { value: 'Home Depot', name: 'vendor' } });
        expect(vendorInput.value).toBe('Home Depot');

        const amountInput = screen.getByPlaceholderText('0.00');
        fireEvent.change(amountInput, { target: { value: '45.99', name: 'amount' } });
        expect(amountInput.value).toBe('45.99');
    });

    it('changes category when clicked', () => {
        renderWithRouter(<LogExpenseScreen />);
        
        const fuelBtn = screen.getByText('Fuel');
        fireEvent.click(fuelBtn);
        
        // Check if fuel button has the active class (bg-primary)
        expect(fuelBtn).toHaveClass('bg-primary');
        
        // Materials should no longer have the active class
        const materialsBtn = screen.getByText('Materials');
        expect(materialsBtn).not.toHaveClass('bg-primary');
    });

    it('submits the form', async () => {
        api.createExpense.mockResolvedValue({ success: true });
        renderWithRouter(<LogExpenseScreen />);
        
        const amountInput = screen.getByPlaceholderText('0.00');
        fireEvent.change(amountInput, { target: { value: '45.99' } });

        const saveBtn = screen.getByText('Save Expense');
        fireEvent.click(saveBtn);
        
        await waitFor(() => {
            expect(api.createExpense).toHaveBeenCalledWith(expect.objectContaining({
                amount: 45.99
            }));
        });
    });

    it('handles receipt file selection', async () => {
        renderWithRouter(<LogExpenseScreen />);
        
        const fileInput = document.querySelector('input[type="file"]');
        const file = new File(['(⌐□_□)'], 'receipt.png', { type: 'image/png' });
        
        // Mock FileReader as a class
        const readAsDataURLMock = vi.fn();
        class MockFileReader {
            constructor() {
                this.readAsDataURL = readAsDataURLMock.mockImplementation(() => {
                    if (this.onloadend) this.onloadend();
                });
            }
        }
        vi.stubGlobal('FileReader', MockFileReader);

        fireEvent.change(fileInput, { target: { files: [file] } });
        
        expect(readAsDataURLMock).toHaveBeenCalledWith(file);
        
        vi.unstubAllGlobals();
    });
});
