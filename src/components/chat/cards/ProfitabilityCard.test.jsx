import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ProfitabilityCard from './ProfitabilityCard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('ProfitabilityCard', () => {
    const mockData = {
        jobId: '500',
        jobTitle: 'Test Job',
        revenue: 1000,
        expenses: 200,
        laborCost: 300,
        netProfit: 500
    };

    it('renders correctly with profitability details', () => {
        render(
            <BrowserRouter>
                <ProfitabilityCard data={mockData} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Job Profitability')).toBeInTheDocument();
        expect(screen.getByText('Test Job')).toBeInTheDocument();
        expect(screen.getByText('$1,000.00')).toBeInTheDocument();
        expect(screen.getByText('-$200.00')).toBeInTheDocument();
        expect(screen.getByText('$500.00')).toBeInTheDocument();
    });

    it('navigates to ledger when View Full Ledger is clicked', () => {
        render(
            <BrowserRouter>
                <ProfitabilityCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText('View Full Ledger');
        fireEvent.click(button);
        
        expect(mockNavigate).toHaveBeenCalledWith('/ledger');
    });
});
