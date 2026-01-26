import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import WorkflowSettingsScreen from './WorkflowSettingsScreen';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';
import { BrowserRouter } from 'react-router-dom';

// Mock React Router
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
    useClerk: vi.fn(),
}));

// Mock SettingsContext
vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn(),
}));

// Mock Header
vi.mock('../components/Header', () => ({
    default: ({ title, subtitle }) => (
        <div data-testid="header">
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    )
}));

describe('WorkflowSettingsScreen', () => {
    const mockSettings = {
        workflow_invoicing: 'manual',
        workflow_quoting: 'manual',
        workflow_payment_timing: 'usually_paid_on_spot',
        workflow_tax_inclusive: true,
        workflow_include_payment_terms: false,
        workflow_enable_reminders: false,
        workflow_job_creation_default: 'unscheduled',
        default_city: 'Dublin',
        default_country: 'Ireland',
        payment_link: 'https://stripe.com/pay'
    };

    const mockUpdateSettings = vi.fn();
    const mockFetchSettings = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        
        useClerk.mockReturnValue({
            user: { publicMetadata: { role: 'OWNER' } }
        });

        useSettings.mockReturnValue({
            settings: mockSettings,
            loading: false,
            updateSettings: mockUpdateSettings,
            fetchSettings: mockFetchSettings
        });
    });

    it('renders loading state', () => {
        useSettings.mockReturnValue({
            loading: true
        });

        const { container } = render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders initial settings correctly', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.getByPlaceholderText('e.g. Dublin').value).toBe('Dublin');
        expect(screen.getByPlaceholderText('e.g. Ireland').value).toBe('Ireland');
        
        // Scope to Invoicing section
        const invoicingSection = screen.getByText('Invoicing Workflow').closest('section');
        const manualInvoicing = within(invoicingSection).getByText('manual').closest('button');
        expect(manualInvoicing).toHaveClass('bg-primary/5');

        expect(screen.getByDisplayValue('https://stripe.com/pay')).toBeInTheDocument();
    });

    it('handles input changes', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        const cityInput = screen.getByPlaceholderText('e.g. Dublin');
        fireEvent.change(cityInput, { target: { value: 'Cork' } });
        expect(cityInput.value).toBe('Cork');

        const countryInput = screen.getByPlaceholderText('e.g. Ireland');
        fireEvent.change(countryInput, { target: { value: 'UK' } });
        expect(countryInput.value).toBe('UK');
    });

    it('handles workflow option selection', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        // Scope to Invoicing section to avoid duplicates
        const invoicingSection = screen.getByText('Invoicing Workflow').closest('section');
        const automaticInvoicing = within(invoicingSection).getByText('automatic').closest('button');
        fireEvent.click(automaticInvoicing);
        expect(automaticInvoicing).toHaveClass('bg-primary/5');

        const quotingSection = screen.getByText('Quoting Workflow').closest('section');
        const neverQuoting = within(quotingSection).getByText('never').closest('button');
        fireEvent.click(neverQuoting);
        expect(neverQuoting).toHaveClass('bg-primary/5');
    });

    it('handles toggle switches', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        // Prices Include Tax toggle
        const taxToggleLabel = screen.getByText('Prices Include Tax');
        const taxToggle = within(taxToggleLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(taxToggle);

        // Include Payment Terms toggle
        const termsToggleLabel = screen.getByText('Include Payment Terms');
        const termsToggle = within(termsToggleLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(termsToggle);

        // Enable Reminders toggle
        const remindersToggleLabel = screen.getByText('Enable Reminders');
        const remindersToggle = within(remindersToggleLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(remindersToggle);

        // Show WhatsApp Button toggle
        const whatsappToggleLabel = screen.getByText('Show WhatsApp Button');
        const whatsappToggle = within(whatsappToggleLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(whatsappToggle);
    });

    it('shows automation options when toggled', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        // Quote Follow-up
        const quoteFollowupLabel = screen.getByText('Smart Quote Follow-up');
        const quoteToggle = within(quoteFollowupLabel.parentElement.parentElement).getByRole('button');
        
        // Initial state should show inputs if setting is true (mock is false by default in this test though)
        expect(screen.queryByLabelText('Delay (Hours)')).not.toBeInTheDocument();
        
        fireEvent.click(quoteToggle);
        expect(screen.getByLabelText('Delay (Hours)')).toBeInTheDocument();

        // Review Requests
        const reviewRequestLabel = screen.getByText('Review Requests');
        const reviewToggle = within(reviewRequestLabel.parentElement.parentElement).getByRole('button');
        
        fireEvent.click(reviewToggle);
        expect(screen.getByLabelText('Review Link (Google/Yelp)')).toBeInTheDocument();
        // There are two "Delay (Hours)" labels now, one for quotes and one for reviews
        expect(screen.getAllByText('Delay (Hours)')).toHaveLength(2);
    });

    it('handles automation input changes', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        // Toggle Quote Follow-up
        const quoteFollowupLabel = screen.getByText('Smart Quote Follow-up');
        const quoteToggle = within(quoteFollowupLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(quoteToggle);

        const delayInput = screen.getByLabelText('Delay (Hours)');
        fireEvent.change(delayInput, { target: { value: '72' } });
        expect(delayInput.value).toBe('72');

        // Toggle Review Requests
        const reviewRequestLabel = screen.getByText('Review Requests');
        const reviewToggle = within(reviewRequestLabel.parentElement.parentElement).getByRole('button');
        fireEvent.click(reviewToggle);

        const reviewLinkInput = screen.getByPlaceholderText('https://g.page/r/your-review-id');
        fireEvent.change(reviewLinkInput, { target: { value: 'https://g.page/mybusiness' } });
        expect(reviewLinkInput.value).toBe('https://g.page/mybusiness');
    });

    it('fetches settings on mount', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        expect(mockFetchSettings).toHaveBeenCalled();
    });

    it('handles save successfully', async () => {
        mockUpdateSettings.mockResolvedValue(true);

        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        const saveButton = screen.getByText('Save Preferences').closest('button');
        fireEvent.click(saveButton);

        expect(mockUpdateSettings).toHaveBeenCalledWith(expect.objectContaining({
            default_city: 'Dublin',
            workflow_invoicing: 'manual'
        }));

        await waitFor(() => {
            expect(screen.getByText('✅ Settings saved successfully')).toBeInTheDocument();
        });
    });

    it('handles save failure', async () => {
        mockUpdateSettings.mockRejectedValue(new Error('API Error'));

        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        const saveButton = screen.getByText('Save Preferences').closest('button');
        fireEvent.click(saveButton);

        await waitFor(() => {
            expect(screen.getByText('Failed to save settings. Please try again.')).toBeInTheDocument();
        });
    });

    it('restricts Invoice Payment Link to OWNER', () => {
        useClerk.mockReturnValue({
            user: { publicMetadata: { role: 'MANAGER' } }
        });

        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        expect(screen.queryByLabelText('Invoice Payment Link')).not.toBeInTheDocument();
        expect(screen.queryByPlaceholderText('https://link.to/your-payment-provider')).not.toBeInTheDocument();
    });

    it('redirects legacy QuickBooks callbacks', () => {
        // Mock URL search params
        const originalLocation = window.location;
        delete window.location;
        window.location = {
            ...originalLocation,
            search: '?qb_success=true',
            href: 'http://localhost/settings/workflow?qb_success=true'
        };

        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        expect(mockNavigate).toHaveBeenCalledWith('/settings/quickbooks?qb_success=true', { replace: true });
        
        window.location = originalLocation;
    });

    it('renders updated Payment Timing labels', () => {
        render(
            <BrowserRouter>
                <WorkflowSettingsScreen />
            </BrowserRouter>
        );

        const paymentSection = screen.getByText('Payment Timing').closest('section');
        expect(within(paymentSection).getAllByText('Manual tracking, default paid')[0]).toBeInTheDocument();
        expect(within(paymentSection).getByText('Always paid on spot')).toBeInTheDocument();
        expect(within(paymentSection).getByText('Paid later')).toBeInTheDocument();
    });
});
