import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import EmployeeSettingsScreen from './EmployeeSettingsScreen';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listEmployees: vi.fn(),
        getBusinessInfo: vi.fn(),
        updateEmployeeWageConfig: vi.fn()
    }
}));

vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn()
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

const mockEmployees = [
    {
        id: 1,
        name: 'John Owner',
        wage_config: {
            model_type: 'hourly_per_job',
            rate_value: 25,
            tax_withholding_rate: 15,
            allow_expense_claims: true
        }
    },
    {
        id: 2,
        name: 'Jane Worker',
        wage_config: null
    }
];

const mockBusinessInfo = {
    owner_id: 1,
    seat_count: 2,
    employee_count: 2
};

describe('EmployeeSettingsScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.listEmployees.mockResolvedValue(mockEmployees);
        api.getBusinessInfo.mockResolvedValue(mockBusinessInfo);
        useSettings.mockReturnValue({ isSingleUserBusiness: false });
        
        // Mock window.alert
        vi.stubGlobal('alert', vi.fn());
    });

    it('renders loading state initially', () => {
        api.listEmployees.mockReturnValue(new Promise(() => {}));
        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );
        expect(document.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders employee list and selects first by default', async () => {
        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('John Owner (You)')).toBeInTheDocument();
            expect(screen.getByText('Jane Worker')).toBeInTheDocument();
        });

        // John Owner should be selected
        expect(screen.getByText('Wage Configuration: John')).toBeInTheDocument();
        expect(screen.getByDisplayValue('25')).toBeInTheDocument();
    });

    it('switches employee when clicked', async () => {
        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('Jane Worker')).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText('Jane Worker').closest('button'));

        expect(screen.getByText('Wage Configuration: Jane')).toBeInTheDocument();
        // Jane has no config, should show defaults (rate 0)
        expect(screen.getByLabelText('RATE ($)')).toHaveValue(0);
    });

    it('updates wage model and rate', async () => {
        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('Wage Configuration: John')).toBeInTheDocument();
        });

        const commissionBtn = screen.getByText('Commission');
        fireEvent.click(commissionBtn);

        expect(commissionBtn).toHaveClass('bg-primary');
        expect(screen.getByText('COMMISSION RATE (%)')).toBeInTheDocument();

        const rateInput = screen.getByLabelText('COMMISSION RATE (%)');
        fireEvent.change(rateInput, { target: { value: '10' } });
        expect(rateInput.value).toBe('10');
    });

    it('handles save successfully', async () => {
        api.updateEmployeeWageConfig.mockResolvedValue({ success: true });
        
        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('Save Settings')).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText('Save Settings'));

        await waitFor(() => {
            expect(api.updateEmployeeWageConfig).toHaveBeenCalledWith(1, expect.objectContaining({
                rate_value: 25,
                model_type: 'hourly_per_job'
            }));
            expect(window.alert).toHaveBeenCalledWith('Settings saved successfully!');
        });
    });

    it('shows upgrade banner for single seat owner', async () => {
        api.listEmployees.mockResolvedValue([mockEmployees[0]]);
        api.getBusinessInfo.mockResolvedValue({
            ...mockBusinessInfo,
            seat_count: 1,
            employee_count: 1
        });
        useSettings.mockReturnValue({ isSingleUserBusiness: true });

        render(
            <MemoryRouter>
                <EmployeeSettingsScreen />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByText(/single-seat plan/)).toBeInTheDocument();
            expect(screen.getByText('UPGRADE PLAN')).toBeInTheDocument();
        });
    });
});
