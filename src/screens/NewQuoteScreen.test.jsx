import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import NewQuoteScreen from './NewQuoteScreen';
import { api } from '../services/api';

// Mock API
vi.mock('../services/api', () => ({
    api: {
        createQuote: vi.fn(),
        geocode: vi.fn(),
        getBusinessSettings: vi.fn(),
        createCustomer: vi.fn(),
    }
}));

// Mock AddressAutocomplete to avoid complexity
vi.mock('../components/AddressAutocomplete', () => ({
    default: ({ value, onChange, placeholder }) => (
        <input 
            data-testid="address-input"
            value={value} 
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
        />
    )
}));

describe('NewQuoteScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.getBusinessSettings.mockResolvedValue({});
    });

    it('submits quote correctly', async () => {
        api.createCustomer.mockResolvedValue({ id: 123 });
        api.createQuote.mockResolvedValue({ id: 999 });

        render(
            <MemoryRouter>
                <NewQuoteScreen />
            </MemoryRouter>
        );

        // Fill form
        fireEvent.change(screen.getByPlaceholderText(/First name/i), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText(/Last name/i), { target: { value: 'Doe' } });
        fireEvent.change(screen.getByTestId('address-input'), { target: { value: '456 Oak St' } });
        fireEvent.change(screen.getByPlaceholderText('Quote title'), { target: { value: 'New Roof' } });

        // Add line item
        const descInput = screen.getByPlaceholderText('Description');
        fireEvent.change(descInput, { target: { value: 'Roofing' } });
        
        const inputs = screen.getAllByRole('spinbutton');
        // Qty is first, Price is second
        fireEvent.change(inputs[0], { target: { value: '10' } });
        fireEvent.change(inputs[1], { target: { value: '50' } });

        // Submit
        const submitBtn = screen.getByText('Create Quote');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(api.createCustomer).toHaveBeenCalled();
            expect(api.createQuote).toHaveBeenCalledWith(expect.objectContaining({
                customer_id: 123,
                title: 'New Roof',
                total_amount: 500, // 10 * 50
                items: expect.arrayContaining([
                    expect.objectContaining({
                        description: 'Roofing',
                        quantity: 10,
                        unit_price: 50
                    })
                ])
            }));
        });
    });

    it('validates required fields on submit', async () => {
        render(
            <MemoryRouter>
                <NewQuoteScreen />
            </MemoryRouter>
        );

        const submitBtn = screen.getByText('Create Quote');
        fireEvent.click(submitBtn);

        expect(screen.getByText('Missing Information')).toBeInTheDocument();
        expect(screen.getByText(/Please provide the following required information/i)).toBeInTheDocument();
        expect(api.createQuote).not.toHaveBeenCalled();
    });

    it('handles API errors during quote creation', async () => {
        api.createQuote.mockRejectedValue(new Error('API failure'));
        api.createCustomer.mockResolvedValue({ id: 123 });

        render(
            <MemoryRouter>
                <NewQuoteScreen />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText(/First name/i), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText(/Last name/i), { target: { value: 'Doe' } });
        fireEvent.change(screen.getByPlaceholderText('Quote title'), { target: { value: 'Fix' } });

        const submitBtn = screen.getByText('Create Quote');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(screen.getByText('Save Failed')).toBeInTheDocument();
            expect(screen.getByText(/Failed to create quote: API failure/i)).toBeInTheDocument();
        });
    });
});
