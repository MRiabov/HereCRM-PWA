import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import NewCustomerScreen from './NewCustomerScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { ToastProvider } from '../context/ToastContext';

// Create mocks at top level
const mockShowToast = vi.fn();

vi.mock('../services/api', () => ({
    api: {
        getCustomer: vi.fn(),
        createCustomer: vi.fn(),
        updateCustomer: vi.fn(),
        geocode: vi.fn()
    }
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn(() => ({
        isSingleUserBusiness: false
    }))
}));

vi.mock('../context/ToastContext', () => ({
    ToastProvider: ({ children }) => <>{children}</>,
    useToast: () => ({
        showToast: mockShowToast
    })
}));

vi.mock('../components/AddressAutocomplete', () => ({
    default: ({ value, onChange, placeholder, className }) => (
        <div className={className}>
            <input 
                data-testid="address-autocomplete"
                value={value} 
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    )
}));



const renderWithRouter = (initialEntries = ['/customers/new']) => {
    return render(
        <ToastProvider>
            <MemoryRouter initialEntries={initialEntries}>
                <Routes>
                    <Route path="/customers/new" element={<NewCustomerScreen />} />
                    <Route path="/customers/:id/edit" element={<NewCustomerScreen />} />
                </Routes>
            </MemoryRouter>
        </ToastProvider>
    );
};

describe('NewCustomerScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        useSettings.mockReturnValue({ isSingleUserBusiness: false });
    });

    it('renders correctly for a new customer', () => {
        renderWithRouter();
        expect(screen.getByText('New Customer')).toBeInTheDocument();
        expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
    });

    it('creates a customer with valid data', async () => {
        api.createCustomer.mockResolvedValue({ id: 'cust_1' });

        renderWithRouter();

        fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: 'Alice' } });
        fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: 'Wonderland' } });
        fireEvent.change(screen.getByLabelText(/Mobile Phone/i), { target: { value: '555-1234' } });
        fireEvent.change(screen.getByTestId('address-autocomplete'), { target: { value: '123 Rabbit Hole' } });

        const submitBtn = screen.getByText('Save Customer');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(api.createCustomer).toHaveBeenCalledWith(expect.objectContaining({
                first_name: 'Alice',
                last_name: 'Wonderland',
                phone: '555-1234',
                street: '123 Rabbit Hole'
            }));
        });
    });

    it('loads customer data in edit mode', async () => {
        const mockCustomer = {
            id: '1',
            first_name: 'Bob',
            last_name: 'Builder',
            phone: '555-9999',
            street: 'Construction Site'
        };
        api.getCustomer.mockResolvedValue(mockCustomer);

        renderWithRouter(['/customers/1/edit']);

        await waitFor(() => {
            expect(api.getCustomer).toHaveBeenCalledWith('1');
        });

        expect(screen.getByText('Edit Customer')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Bob')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Builder')).toBeInTheDocument();
        expect(screen.getByDisplayValue('555-9999')).toBeInTheDocument();
    });

    it('handles robust name splitting in edit mode', async () => {
        const mockCustomer = {
            id: '2',
            name: 'Charlie Brown',
            phone: '555-2222'
        };
        api.getCustomer.mockResolvedValue(mockCustomer);

        renderWithRouter(['/customers/2/edit']);

        await waitFor(() => {
            expect(screen.getByDisplayValue('Charlie')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Brown')).toBeInTheDocument();
        });
    });

    it('previews address using geocoding', async () => {
        api.geocode.mockResolvedValue({
            full_address: '123 Verified St, City, Country',
            latitude: 45.0,
            longitude: 90.0
        });

        renderWithRouter();

        const addressInput = screen.getByTestId('address-autocomplete');
        fireEvent.change(addressInput, { target: { value: '123 Unverified St' } });

        const previewBtn = screen.getByText('Preview on Map');
        fireEvent.click(previewBtn);

        await waitFor(() => {
            expect(api.geocode).toHaveBeenCalledWith({ address: '123 Unverified St' });
            expect(screen.getByDisplayValue('123 Verified St, City, Country')).toBeInTheDocument();
            expect(screen.getByAltText('Location Preview')).toBeInTheDocument();
        });
    });

    it('handles API errors during customer creation', async () => {
        api.createCustomer.mockRejectedValue(new Error('API failure'));

        renderWithRouter();

        fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: 'Bad' } });
        fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: 'Customer' } });

        const submitBtn = screen.getByText('Save Customer');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(mockShowToast).toHaveBeenCalledWith(expect.stringContaining('Failed to create customer: API failure'));
        });
    });

    it('validates required fields on submit', async () => {
        renderWithRouter();

        const submitBtn = screen.getByText('Save Customer');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(mockShowToast).toHaveBeenCalledWith("Please fix the errors below to continue.");
            expect(screen.getByText(/Name or Company is required/i)).toBeInTheDocument();
        });
        expect(api.createCustomer).not.toHaveBeenCalled();
    });
});
