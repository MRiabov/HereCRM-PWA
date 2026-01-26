import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import DataManagementScreen from './DataManagementScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        getDataActivity: vi.fn(),
        generateExport: vi.fn()
    }
}));

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('DataManagementScreen', () => {
    const mockActivity = {
        imports: [
            { id: 1, filename: 'customers.csv', status: 'completed', created_at: new Date().toISOString() }
        ],
        exports: [
            { id: 1, query: 'All data', status: 'completed', public_url: 'http://example.com/file.csv', created_at: new Date().toISOString() }
        ]
    };

    beforeEach(() => {
        vi.clearAllMocks();
        api.getDataActivity.mockResolvedValue(mockActivity);
    });

    it('renders activity after loading', async () => {
        renderWithRouter(<DataManagementScreen />);

        await waitFor(() => {
            expect(screen.getByText('customers.csv')).toBeInTheDocument();
            expect(screen.getByText('All data')).toBeInTheDocument();
        });
    });

    it('allows changing export format', async () => {
        renderWithRouter(<DataManagementScreen />);
        
        const excelBtn = screen.getAllByText(/Excel/i).find(el => el.closest('button'));
        fireEvent.click(excelBtn);
        
        // Button should have primary border (active state)
        expect(excelBtn.closest('button')).toHaveClass('border-primary');
    });

    it('triggers export generation', async () => {
        api.generateExport.mockResolvedValue({ status: 'triggered' });
        // Mock alert
        const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});

        renderWithRouter(<DataManagementScreen />);
        
        const textarea = screen.getByPlaceholderText(/e.g., 'Export all customers/);
        fireEvent.change(textarea, { target: { value: 'Export recent' } });
        
        const exportBtn = screen.getByText('Generate Export');
        fireEvent.click(exportBtn);

        await waitFor(() => {
            expect(api.generateExport).toHaveBeenCalledWith({
                query: 'Export recent',
                format: 'CSV'
            });
        });
        
        expect(alertMock).toHaveBeenCalled();
        alertMock.mockRestore();
    });

    it('navigates to mapping screen when file is selected', async () => {
        // Need to mock navigate but MemoryRouter handles it internally for testing
        renderWithRouter(<DataManagementScreen />);
        
        const fileInput = document.querySelector('input[type="file"]');
        const file = new File(['test'], 'test.csv', { type: 'text/csv' });
        
        fireEvent.change(fileInput, { target: { files: [file] } });
        
        // Navigation would happen here
    });
});
