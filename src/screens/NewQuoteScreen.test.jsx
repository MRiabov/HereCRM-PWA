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

        // There are two "$100.00" - one for line item, one for total
        const totals = await screen.findAllByText('$100.00');
        expect(totals.length).toBeGreaterThanOrEqual(1);
    });

    it('adds and removes line items', async () => {
        renderWithRouter();

        const addBtn = screen.getByText('Add Line Item');
        fireEvent.click(addBtn);

        const descInputs = screen.getAllByPlaceholderText('Description');
        expect(descInputs).toHaveLength(2);

        const removeBtns = screen.getAllByText(/Remove Item/);
        fireEvent.click(removeBtns[0]);

        expect(screen.getAllByPlaceholderText('Description')).toHaveLength(1);
    });

    it('auto-fills price from service catalog', async () => {
        api.getBusinessSettings.mockResolvedValue({
            service_catalog: [
                { name: 'Window Cleaning', price: 85.0 }
            ]
        });

        renderWithRouter();

        // Wait for catalog to load - check for the option in datalist by value
        await waitFor(() => {
            const option = document.querySelector('#service-catalog option[value="Window Cleaning"]');
            expect(option).toBeInTheDocument();
        });

        const descInput = screen.getByPlaceholderText('Description');
        fireEvent.change(descInput, { target: { value: 'Window Cleaning' } });

        await waitFor(() => {
            expect(screen.getByLabelText('Unit Price')).toHaveValue(85);
        });
    });

    it('shows validation errors for required fields', async () => {
        renderWithRouter();

        const submitBtn = screen.getByText('Create Quote');
        fireEvent.click(submitBtn);

        expect(await screen.findByPlaceholderText('First name is required')).toBeInTheDocument();
        expect(await screen.findByPlaceholderText('Last name is required')).toBeInTheDocument();
        expect(await screen.findByPlaceholderText('Property address is required')).toBeInTheDocument();
    });

    it('creates a new customer if none selected', async () => {
        api.createCustomer.mockResolvedValue({ id: 'new_cust_1' });
        
        renderWithRouter();

        fireEvent.change(screen.getByPlaceholderText('First name'), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText('Last name'), { target: { value: 'Smith' } });
        fireEvent.change(screen.getByTestId('address-autocomplete'), { target: { value: '456 Oak St' } });

        const submitBtn = screen.getByText('Create Quote');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(api.createCustomer).toHaveBeenCalledWith(expect.objectContaining({
                name: 'Jane Smith',
                street: '456 Oak St'
            }));
        });
    });
});
