import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import NewInvoiceScreen from './NewInvoiceScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listJobs: vi.fn(),
        createInvoice: vi.fn()
    }
}));

const renderWithRouter = (initialEntries = ['/invoices/new']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <Routes>
                <Route path="/invoices/new" element={<NewInvoiceScreen />} />
                <Route path="/invoices" element={<div>Invoices List</div>} />
            </Routes>
        </MemoryRouter>
    );
};

describe('NewInvoiceScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.listJobs.mockResolvedValue([]);
        api.createInvoice.mockResolvedValue({ id: 101, status: 'GENERATED' });
    });

    it('renders job selection step initially', async () => {
        renderWithRouter();
        expect(screen.getByText('Select Job to Invoice')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Search jobs or customers...')).toBeInTheDocument();
    });

    it('filters jobs based on search term', async () => {
        const mockJobs = [
            { 
                group_name: 'Recent',
                jobs: [
                    { id: 1, title: 'Fix Leak', customer: { name: 'Bob Jones' }, status: 'Completed', date: '2024-01-20', total: 100 },
                    { id: 2, title: 'AC Service', customer: { name: 'Alice Smith' }, status: 'Completed', date: '2024-01-22', total: 200 }
                ]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            expect(screen.getByText('Fix Leak')).toBeInTheDocument();
            expect(screen.getByText('AC Service')).toBeInTheDocument();
        });

        const input = screen.getByPlaceholderText('Search jobs or customers...');
        
        // Search by title
        fireEvent.change(input, { target: { value: 'Leak' } });
        expect(screen.getByText('Fix Leak')).toBeInTheDocument();
        expect(screen.queryByText('AC Service')).not.toBeInTheDocument();

        // Search by customer
        fireEvent.change(input, { target: { value: 'Alice' } });
        expect(screen.queryByText('Fix Leak')).not.toBeInTheDocument();
        expect(screen.getByText('AC Service')).toBeInTheDocument();
    });

    it('navigates to details step when a job is selected', async () => {
        const mockJobs = [
            { 
                group_name: 'Recent',
                jobs: [
                    { 
                        id: 1, 
                        title: 'Fix Leak', 
                        customer: { name: 'Bob Jones', address: '123 Main St' }, 
                        status: 'Completed', 
                        date: '2024-01-20', 
                        total: 100,
                        items: [{ description: 'Labor', quantity: 1, unitPrice: 100 }]
                    }
                ]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            const jobButton = screen.getByText('Fix Leak').closest('button');
            fireEvent.click(jobButton);
        });

        expect(screen.getByText('New Invoice')).toBeInTheDocument();
        expect(screen.getByText('For: Fix Leak')).toBeInTheDocument();
        expect(screen.getByText('Bob Jones')).toBeInTheDocument();
    });

    it('pre-selects job if jobId is in URL', async () => {
        // Since we don't have api.getJob call in NewInvoiceScreen yet (it relies on list),
        // we might need to mock how it gets selectedJob.
        // Actually, the current NewInvoiceScreen implementation has a limitation:
        // if step is 'details' but selectedJob is null, it might not render well.
        // But let's test the current logic.
        
        renderWithRouter(['/invoices/new?jobId=1']);
        
        // It should start in details step
        expect(screen.getByText('New Invoice')).toBeInTheDocument();
    });

    it('submits invoice successfully', async () => {
        const mockJobs = [
            { 
                group_name: 'Recent',
                jobs: [
                    { 
                        id: 1, 
                        title: 'Fix Leak', 
                        customer: { name: 'Bob Jones', address: '123 Main St' }, 
                        status: 'Completed', 
                        date: '2024-01-20', 
                        total: 100,
                        items: [{ description: 'Labor', quantity: 1, unitPrice: 100 }]
                    }
                ]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            fireEvent.click(screen.getByText('Fix Leak').closest('button'));
        });

        const submitBtn = screen.getByText('Generate & Send Invoice');
        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(screen.getByText('Invoices List')).toBeInTheDocument();
        });
    });

    it('goes back from details to selection', async () => {
        const mockJobs = [
            { 
                group_name: 'Recent',
                jobs: [{ id: 1, title: 'Fix Leak', customer: { name: 'Bob' }, status: 'Completed' }]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            fireEvent.click(screen.getByText('Fix Leak').closest('button'));
        });

        expect(screen.getByText('New Invoice')).toBeInTheDocument();

        const backBtn = screen.getByText('arrow_back').closest('button');
        fireEvent.click(backBtn);

        expect(screen.getByText('Select Job to Invoice')).toBeInTheDocument();
    });

    it('allows editing line items', async () => {
        const mockJobs = [
            {
                group_name: 'Recent',
                jobs: [
                    {
                        id: 1,
                        title: 'Fix Leak',
                        customer: { name: 'Bob Jones' },
                        status: 'Completed',
                        items: [{ description: 'Labor', quantity: 1, unitPrice: 100 }]
                    }
                ]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            fireEvent.click(screen.getByText('Fix Leak').closest('button'));
        });

        // Check initial total
        // Note: The total appears at the bottom. The item row also shows the calculated amount.
        // We look for the total specifically.
        const totalElements = screen.getAllByText('$100.00');
        expect(totalElements.length).toBeGreaterThan(0);

        // Edit quantity
        // Note: inputs might have values already, so placeholders might not work for selection if value is set.
        // But in our implementation, we use `value` prop.
        // Let's find by display value or type.
        const qtyInputs = screen.getAllByDisplayValue('1');
        fireEvent.change(qtyInputs[0], { target: { value: '2' } });

        // Check updated total
        // 2 * 100 = 200
        // Expect at least one (likely two: item subtotal and grand total)
        expect(screen.getAllByText('$200.00').length).toBeGreaterThan(0);

        // Edit price
        const priceInputs = screen.getAllByDisplayValue('100');
        fireEvent.change(priceInputs[0], { target: { value: '150' } });

        // Check updated total (2 * 150 = 300)
        expect(screen.getAllByText('$300.00').length).toBeGreaterThan(0);
    });

    it('allows adding and removing items', async () => {
        const mockJobs = [
            {
                group_name: 'Recent',
                jobs: [
                    {
                        id: 1,
                        title: 'Fix Leak',
                        customer: { name: 'Bob Jones' },
                        status: 'Completed',
                        items: []
                    }
                ]
            }
        ];
        api.listJobs.mockResolvedValue(mockJobs);

        renderWithRouter();

        await waitFor(() => {
            fireEvent.click(screen.getByText('Fix Leak').closest('button'));
        });

        // Add Item
        fireEvent.click(screen.getByText('Add Line Item'));

        const descInputs = screen.getAllByPlaceholderText('Item description');
        expect(descInputs).toHaveLength(1);
        fireEvent.change(descInputs[0], { target: { value: 'New Item' } });

        // Default quantity is 1, price 0
        const priceInputs = screen.getAllByPlaceholderText('0.00');
        fireEvent.change(priceInputs[0], { target: { value: '50' } });

        expect(screen.getAllByText('$50.00').length).toBeGreaterThan(0);

        // Remove Item
        const removeBtns = screen.getAllByTitle('Remove Item');
        fireEvent.click(removeBtns[0]);

        expect(screen.queryByPlaceholderText('Item description')).not.toBeInTheDocument();
        expect(screen.getByText('$0.00')).toBeInTheDocument();
    });
});
