import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import QuoteReadyCard from './QuoteReadyCard';

describe('QuoteReadyCard', () => {
    const mockData = {
        customer_name: 'Alice',
        total: 250,
        itemsSummary: 'AC Service'
    };
    const mockOnExecute = vi.fn();

    it('renders correctly', () => {
        render(<QuoteReadyCard data={mockData} onExecute={mockOnExecute} />);
        
        expect(screen.getByText('Quote Generated')).toBeInTheDocument();
        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.getByText('$250.00')).toBeInTheDocument();
    });

    it('calls onExecute with SendQuoteWhatsApp when WhatsApp button is clicked', () => {
        render(<QuoteReadyCard data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText('Send via WhatsApp'));
        expect(mockOnExecute).toHaveBeenCalledWith('SendQuoteWhatsApp', expect.anything());
    });

    it('calls onExecute with SendQuoteEmail when Email button is clicked', () => {
        render(<QuoteReadyCard data={mockData} onExecute={mockOnExecute} />);
        
        fireEvent.click(screen.getByText('Email Quote'));
        expect(mockOnExecute).toHaveBeenCalledWith('SendQuoteEmail', expect.anything());
    });
});
