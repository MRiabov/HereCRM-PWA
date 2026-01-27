import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import RequestUpgradeCard from './RequestUpgradeCard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('RequestUpgradeCard', () => {
    const mockData = {
        featureName: 'Pro Features',
        price: 15,
        period: 'mo',
        description: 'Get all the pro features.'
    };

    it('renders correctly', () => {
        render(
            <BrowserRouter>
                <RequestUpgradeCard data={mockData} />
            </BrowserRouter>
        );
        
        expect(screen.getByText(/Pro Features is a Premium Addon/i)).toBeInTheDocument();
        expect(screen.getByText(/Get all the pro features/i)).toBeInTheDocument();
        expect(screen.getByText(/\$15\/mo/i)).toBeInTheDocument();
    });

    it('navigates to subscription when Buy Addon is clicked', () => {
        render(
            <BrowserRouter>
                <RequestUpgradeCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText(/Buy Addon/i);
        fireEvent.click(button);
        
        expect(mockNavigate).toHaveBeenCalledWith('/settings/subscription');
    });

    it('navigates to subscription when Learn More is clicked', () => {
        render(
            <BrowserRouter>
                <RequestUpgradeCard data={mockData} />
            </BrowserRouter>
        );
        
        const button = screen.getByText('Learn More');
        fireEvent.click(button);
        
        expect(mockNavigate).toHaveBeenCalledWith('/settings/subscription');
    });
});
