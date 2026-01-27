import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import SearchCard from './SearchCard';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('SearchCard', () => {
    it('renders query draft correctly', () => {
        const mockData = { query: 'leaks', entity_type: 'job' };
        render(
            <BrowserRouter>
                <SearchCard data={mockData} onExecute={vi.fn()} />
            </BrowserRouter>
        );
        
        expect(screen.getByText(/"leaks"/i)).toBeInTheDocument();
        expect(screen.getByText(/Filtering by: job/i)).toBeInTheDocument();
        expect(screen.getByText('Search Now')).toBeInTheDocument();
    });

    it('renders search results correctly', () => {
        const mockData = {
            query: 'Marcus',
            results: [
                { id: '1', type: 'customer', name: 'Marcus Aurelius', phone: '555-1234' },
                { id: '101', type: 'job', description: 'Repair for Marcus', customer_name: 'Marcus' }
            ]
        };
        render(
            <BrowserRouter>
                <SearchCard data={mockData} onExecute={vi.fn()} />
            </BrowserRouter>
        );
        
        expect(screen.getByText('Marcus Aurelius')).toBeInTheDocument();
        expect(screen.getByText('Repair for Marcus')).toBeInTheDocument();
    });

    it('navigates to customer edit when customer result is clicked', () => {
        const mockData = {
            query: 'Marcus',
            results: [{ id: '1', type: 'customer', name: 'Marcus Aurelius' }]
        };
        render(
            <BrowserRouter>
                <SearchCard data={mockData} onExecute={vi.fn()} />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByText('Marcus Aurelius'));
        expect(mockNavigate).toHaveBeenCalledWith('/customers/1/edit');
    });
});
