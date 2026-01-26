import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import NewQuoteScreen from './NewQuoteScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getCustomer: vi.fn(),
        getBusinessSettings: vi.fn(),
        createQuote: vi.fn(),
        createCustomer: vi.fn(),
        geocode: vi.fn()
    }
}));

vi.mock('../components/AddressAutocomplete', () => ({
    default: ({ value, onChange, placeholder }) => (
        <input 
            data-testid="address-autocomplete"
            value={value} 
            onChange={(e) => onChange(e.target.value)} 
            placeholder={placeholder}
        />
    )
}));

const renderWithRouter = (initialEntries = ['/quotes/new']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <Routes>
                <Route path="/quotes/new" element={<NewQuoteScreen />} />
            </Routes>
        </MemoryRouter>
    );
};

describe('NewQuoteScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.getBusinessSettings.mockResolvedValue({ service_catalog: [] });
    });

    it('renders correctly for a new quote', () => {
        renderWithRouter();
        expect(screen.getByText('New Quote')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('First name')).toBeInTheDocument();
    });

    it('pre-fills customer data when customerId is in URL', async () => {
        const mockCustomer = {
            id: '123',
            first_name: 'John',
            last_name: 'Doe',
            phone: '555-0199',
            street: '123 Main St'
        };
        api.getCustomer.mockResolvedValue(mockCustomer);

        renderWithRouter(['/quotes/new?customerId=123']);

        await waitFor(() => {
            expect(api.getCustomer).toHaveBeenCalledWith('123');
        });

        expect(screen.getByDisplayValue('John')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
    });

    it('calculates total correctly', async () => {
        renderWithRouter();

        const descInput = screen.getByPlaceholderText('Description');
        const qtyInput = screen.getByLabelText('Qty');
        const priceInput = screen.getByLabelText('Unit Price');

        fireEvent.change(descInput, { target: { value: 'Test Service' } });
        fireEvent.change(qtyInput, { target: { value: '2' } });
        fireEvent.change(priceInput, { target: { value: '50' } });

        expect(screen.getByText('$100.00')).toBeInTheDocument();
    });
});
