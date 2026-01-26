import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import InvoiceScreen from './InvoiceScreen';
import { api } from '../services/api';
import { SettingsContext } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listInvoices: vi.fn(),
        getInvoice: vi.fn()
    }
}));

const mockSettings = {
    payment_link: 'https://stripe.com/pay',
    workflow: { invoices: true, quotes: true }
};

const renderWithContext = (ui, { route = '/invoices' } = {}) => {
    return render(
        <SettingsContext.Provider value={{ settings: mockSettings, updateSettings: vi.fn() }}>
            <MemoryRouter initialEntries={[route]}>
                <Routes>
                    <Route path="/invoices" element={<InvoiceScreen />} />
                    <Route path="/invoices/:id" element={<InvoiceScreen />} />
                </Routes>
            </MemoryRouter>
        </SettingsContext.Provider>
    );
};

describe('InvoiceScreen', () => {
    const mockInvoices = [
        { id: 1, invoice_number: 'INV-001', total_amount: 150.0, status: 'paid', issued_at: new Date().toISOString() },
        { id: 2, invoice_number: 'INV-002', total_amount: 200.0, status: 'pending', issued_at: new Date().toISOString() }
    ];

    const mockInvoiceDetail = {
        id: 1,
        invoice_number: 'INV-001',
        total_amount: 150.0,
        status: 'paid',
        issued_at: new Date().toISOString(),
        due_date: new Date().toISOString(),
        customer: { name: 'John Doe', phone: '1234567890', street: '123 Main St', city: 'Dublin', zip: 'D1' },
        items: [{ description: 'Test Service', quantity: 1, amount: 150.0 }]
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders list of invoices when no ID provided', async () => {
        api.listInvoices.mockResolvedValue(mockInvoices);
        renderWithContext(<InvoiceScreen />);

        await waitFor(() => {
            expect(screen.getByText('#INV-001')).toBeInTheDocument();
            expect(screen.getByText('#INV-002')).toBeInTheDocument();
        });
        
        expect(screen.getByText('$150')).toBeInTheDocument();
        expect(screen.getByText('$200')).toBeInTheDocument();
    });

    it('renders invoice details when ID is provided', async () => {
        api.getInvoice.mockResolvedValue(mockInvoiceDetail);
        renderWithContext(<InvoiceScreen />, { route: '/invoices/1' });

        await waitFor(() => {
            expect(screen.getByText('Invoice #INV-001')).toBeInTheDocument();
            expect(screen.getByText('John Doe')).toBeInTheDocument();
        });
        
        expect(screen.getByText('Test Service')).toBeInTheDocument();
        expect(screen.getByText('Pay Now')).toBeInTheDocument();
    });

    it('shows error state when fetch fails', async () => {
        api.listInvoices.mockRejectedValue(new Error('Network Error'));
        renderWithContext(<InvoiceScreen />);

        await waitFor(() => {
            expect(screen.getByText('Error loading invoice')).toBeInTheDocument();
            expect(screen.getByText('Network Error')).toBeInTheDocument();
        });
    });
});
