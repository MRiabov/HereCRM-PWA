import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import QuotesScreen from './QuotesScreen';

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('QuotesScreen', () => {
    it('renders header and summary', () => {
        renderWithRouter(<QuotesScreen />);
        expect(screen.getByText('Quotes')).toBeInTheDocument();
        expect(screen.getByText('Proposal Manager')).toBeInTheDocument();
    });

    it('switches between tabs', () => {
        renderWithRouter(<QuotesScreen />);
        
        const acceptedTab = screen.getByText('Accepted');
        fireEvent.click(acceptedTab);
        
        expect(screen.getByText('No accepted quotes yet')).toBeInTheDocument();
        expect(acceptedTab).toHaveClass('text-primary');

        const expiredTab = screen.getByText('Expired');
        fireEvent.click(expiredTab);
        expect(screen.getByText('Pipe Fitting')).toBeInTheDocument();
    });

    it('renders pending quote details', () => {
        renderWithRouter(<QuotesScreen />);
        
        expect(screen.getByText('Furnace System Upgrade')).toBeInTheDocument();
        expect(screen.getByText('Bob Jones • 500 W 23rd St')).toBeInTheDocument();
        expect(screen.getByText('$4,299.00')).toBeInTheDocument();
    });

    it('shows customer history in pending quote', () => {
        renderWithRouter(<QuotesScreen />);
        
        expect(screen.getByText(/Looks good, but can we swap/)).toBeInTheDocument();
        expect(screen.getByText('Viewed Proposal')).toBeInTheDocument();
    });

    it('renders convert to job button', () => {
        renderWithRouter(<QuotesScreen />);
        expect(screen.getByText('Convert to Job')).toBeInTheDocument();
    });
});
