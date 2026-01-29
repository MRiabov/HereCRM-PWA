import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import NewJobScreen from './NewJobScreen';
import { api } from '../services/api';

// Create mocks at top level
const { mockShowToast } = vi.hoisted(() => ({
    mockShowToast: vi.fn()
}));

vi.mock('../services/api', () => ({
    api: {
        getJob: vi.fn(),
        getCustomer: vi.fn(),
        getBusinessSettings: vi.fn(),
        createJob: vi.fn(),
        updateJob: vi.fn(),
        createCustomer: vi.fn(),
        geocode: vi.fn(),
        listEmployees: vi.fn(),
        listServices: vi.fn()
    }
}));

// Use a single mock call for EACH context to ensure Vitest handles them correctly
vi.mock('../context/SettingsContext', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useSettings: () => ({
            settings: {
                workflow_job_creation_default: 'unscheduled'
            },
            employees: [],
            isSingleUserBusiness: true
        })
    };
});

vi.mock('../context/ToastContext', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useToast: () => ({
            showToast: mockShowToast
        }),
        ToastProvider: ({ children }) => <>{children}</>
    };
});

vi.mock('../components/AddressAutocomplete', () => ({
    default: ({ value, onChange, placeholder, className }) => (
        <div className={className}>
            <input 
                data-testid="address-autocomplete"
                value={value} 
                onChange={(e) => onChange(e.target.value)} 
                placeholder={placeholder}
            />
        </div>
    )
}));

const renderWithRouter = (initialEntries = ['/jobs/new']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <Routes>
                <Route path="/jobs/new" element={<NewJobScreen />} />
                <Route path="/jobs/:id/edit" element={<NewJobScreen />} />
            </Routes>
        </MemoryRouter>
    );
};

describe('NewJobScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.getBusinessSettings.mockResolvedValue({ service_catalog: [] });
        api.listEmployees.mockResolvedValue([]);
        api.listServices.mockResolvedValue([]);
        api.createCustomer.mockResolvedValue({ id: 123 });
    });

    it('renders correctly for a new job', () => {
        renderWithRouter();
        expect(screen.getByText(/New job/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/First name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Last name/i)).toBeInTheDocument();
    });

    it('pre-fills customer data when customerId is in URL', async () => {
        const mockCustomer = {
            id: '123',
            first_name: 'John',
            last_name: 'Doe',
            phone: '555-0199',
            email: 'john@example.com',
            street: '123 Main St'
        };
        api.getCustomer.mockResolvedValue(mockCustomer);

        renderWithRouter(['/jobs/new?customerId=123']);

        await waitFor(() => {
            expect(api.getCustomer).toHaveBeenCalledWith('123');
        });

        expect(screen.getByDisplayValue('John')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
        expect(screen.getByDisplayValue('555-0199')).toBeInTheDocument();
        expect(screen.getByDisplayValue('john@example.com')).toBeInTheDocument();
        expect(screen.getByDisplayValue('123 Main St')).toBeInTheDocument();
    });

    it('validates required fields on submit', async () => {
        renderWithRouter();

        const submitBtn = screen.getByText('Create Job');
        fireEvent.click(submitBtn);

        expect(screen.getByText('Client name required')).toBeInTheDocument();
        expect(mockShowToast).toHaveBeenCalledWith("Please fix the errors below to continue.");
        expect(api.createJob).not.toHaveBeenCalled();
    });

    it('creates a job with valid data', async () => {
        api.createJob.mockResolvedValue({ id: 'job_1' });
        api.createCustomer.mockResolvedValue({ id: 'cust_1' });

        renderWithRouter();

        fireEvent.change(screen.getByPlaceholderText(/First name/i), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText(/Last name/i), { target: { value: 'Smith' } });
        fireEvent.change(screen.getByTestId('address-autocomplete'), { target: { value: '456 Oak St' } });
        
        const submitBtn = screen.getByText('Create Job');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(api.createCustomer).toHaveBeenCalled();
            expect(api.createJob).toHaveBeenCalledWith(expect.objectContaining({
                customer_id: 'cust_1',
                location: '456 Oak St'
            }));
        });
    });

    it('loads job data in edit mode', async () => {
        const mockJob = {
            id: '1',
            description: 'Fix leak',
            location: '789 Pine St',
            customer: {
                first_name: 'Alice',
                last_name: 'Wonder'
            },
            line_items: [{ description: 'Washers', quantity: 2, unit_price: 5 }]
        };
        api.getJob.mockResolvedValue(mockJob);

        renderWithRouter(['/jobs/1/edit']);

        await waitFor(() => {
            expect(api.getJob).toHaveBeenCalledWith('1');
            expect(screen.getByText('Edit job')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Alice')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Fix leak')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Washers')).toBeInTheDocument();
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
        });
    });

    it('handles API errors during job creation', async () => {
        api.createJob.mockRejectedValue(new Error('API failure'));

        renderWithRouter();

        fireEvent.change(screen.getByPlaceholderText(/First name/i), { target: { value: 'Jane' } });
        fireEvent.change(screen.getByPlaceholderText(/Last name/i), { target: { value: 'Smith' } });
        fireEvent.change(screen.getByTestId('address-autocomplete'), { target: { value: '456 Oak St' } });

        const submitBtn = screen.getByText('Create Job');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(mockShowToast).toHaveBeenCalledWith(expect.stringContaining('Failed to create job: API failure'));
        });
    });
});
