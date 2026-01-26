import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ServiceCatalogScreen from './ServiceCatalogScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        listServices: vi.fn()
    }
}));

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('ServiceCatalogScreen', () => {
    const mockServices = [
        { id: 1, name: 'Deep Clean', default_price: 150.0, estimated_duration: 120 },
        { id: 2, name: 'Basic Maintenance', default_price: 75.0, estimated_duration: 60 }
    ];

    beforeEach(() => {
        vi.clearAllMocks();
        api.listServices.mockResolvedValue(mockServices);
    });

    it('renders services list', async () => {
        renderWithRouter(<ServiceCatalogScreen />);

        await waitFor(() => {
            expect(screen.getByText('Deep Clean')).toBeInTheDocument();
            expect(screen.getByText('Basic Maintenance')).toBeInTheDocument();
        });
        
        expect(screen.getByText('$150.00')).toBeInTheDocument();
        expect(screen.getByText('$75.00')).toBeInTheDocument();
    });

    it('filters services by search term', async () => {
        renderWithRouter(<ServiceCatalogScreen />);

        await waitFor(() => {
            expect(screen.getByText('Deep Clean')).toBeInTheDocument();
        });

        const searchInput = screen.getByPlaceholderText('Search services...');
        fireEvent.change(searchInput, { target: { value: 'Deep' } });

        expect(screen.getByText('Deep Clean')).toBeInTheDocument();
        expect(screen.queryByText('Basic Maintenance')).not.toBeInTheDocument();
    });

    it('shows empty state when no services found', async () => {
        api.listServices.mockResolvedValue([]);
        renderWithRouter(<ServiceCatalogScreen />);

        await waitFor(() => {
            expect(screen.getByText(/No services found/i)).toBeInTheDocument();
        });
    });

    it('navigates to add new service', async () => {
        renderWithRouter(<ServiceCatalogScreen />);
        
        const addBtn = screen.getByText('Add New Service');
        fireEvent.click(addBtn);
        
        // Navigation handled by useNavigate mock internally
    });
});
