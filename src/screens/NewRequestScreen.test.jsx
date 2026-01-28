import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import NewRequestScreen from './NewRequestScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getRequest: vi.fn(),
        getCustomer: vi.fn(),
        createRequest: vi.fn(),
        updateRequest: vi.fn(),
        createCustomer: vi.fn(),
        geocode: vi.fn(),
        listServices: vi.fn()
    }
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: () => ({
        settings: {},
        employees: [],
        isSingleUserBusiness: true
    })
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

const renderWithRouter = (initialEntries = ['/requests/new']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <Routes>
                <Route path="/requests/new" element={<NewRequestScreen />} />
                <Route path="/requests/:id/edit" element={<NewRequestScreen />} />
            </Routes>
        </MemoryRouter>
    );
};

describe('NewRequestScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.listServices.mockResolvedValue([]);
        api.createCustomer.mockResolvedValue({ id: 123 });
    });

    it('renders correctly for a new request', () => {
        renderWithRouter();
        expect(screen.getByText(/New Request/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/First Name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Last Name/i)).toBeInTheDocument();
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

        renderWithRouter(['/requests/new?customerId=123']);

        await waitFor(() => {
            expect(api.getCustomer).toHaveBeenCalledWith('123');
        });

        expect(screen.getByDisplayValue('John')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
        expect(screen.getByDisplayValue('555-0199')).toBeInTheDocument();
        expect(screen.getByDisplayValue('123 Main St')).toBeInTheDocument();
    });

    it('creates a request with valid data', async () => {
        api.createRequest.mockResolvedValue({ id: 'req_1' });
        api.createCustomer.mockResolvedValue({ id: 'cust_1' });

        renderWithRouter();

        fireEvent.change(screen.getByPlaceholderText(/First Name/i), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText(/Last Name/i), { target: { value: 'Smith' } });
        fireEvent.change(screen.getByTestId('address-autocomplete'), { target: { value: '456 Oak St' } });
        fireEvent.change(screen.getByPlaceholderText(/Problem\/Description/i), { target: { value: 'Leaking tap' } });

        // Add an item
        const addBtn = screen.getByText(/Add Line Item/i);
        fireEvent.click(addBtn);
        
        const descriptions = screen.getAllByPlaceholderText(/Description/i);
        fireEvent.change(descriptions[descriptions.length-1], { target: { value: 'Fix Tap' } });

        const saveBtn = screen.getByText(/Save Request/i);
        fireEvent.click(saveBtn);

        await waitFor(() => {
            expect(api.createCustomer).toHaveBeenCalled();
            expect(api.createRequest).toHaveBeenCalledWith(expect.objectContaining({
                customer_id: 'cust_1',
                description: 'Leaking tap'
            }));
        });
    });

    it('loads request data in edit mode', async () => {
        const mockRequest = {
            id: '1',
            description: 'Broken window',
            customer: {
                first_name: 'Alice',
                last_name: 'Wonder'
            },
            line_items: [{ description: 'Glass', quantity: 1, unit_price: 100 }]
        };
        api.getRequest.mockResolvedValue(mockRequest);

        renderWithRouter(['/requests/new?requestId=1']); // Using requestId query param as per component logic

        await waitFor(() => {
            expect(api.getRequest).toHaveBeenCalledWith('1');
            expect(screen.getByText('Edit Request')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Alice')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Broken window')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Glass')).toBeInTheDocument();
        });
    });
});
