import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ImportMappingScreen from './ImportMappingScreen';

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('ImportMappingScreen', () => {
    it('renders header and titles', () => {
        renderWithRouter(<ImportMappingScreen />);
        expect(screen.getByText('Header Mapping')).toBeInTheDocument();
        expect(screen.getByText('Verify AI suggestions')).toBeInTheDocument();
        expect(screen.getAllByText('CSV Column').length).toBeGreaterThan(0);
    });

    it('renders hardcoded mappings', () => {
        renderWithRouter(<ImportMappingScreen />);
        expect(screen.getByText('Client Name')).toBeInTheDocument();
        expect(screen.getByText('Phone #')).toBeInTheDocument();
        expect(screen.getByText('Home Address')).toBeInTheDocument();
        expect(screen.getByText('Notes / History')).toBeInTheDocument();
    });

    it('shows uncertain match styling', () => {
        renderWithRouter(<ImportMappingScreen />);
        expect(screen.getByText('Uncertain Match')).toBeInTheDocument();
    });

    it('allows changing a mapping', () => {
        renderWithRouter(<ImportMappingScreen />);
        
        // Find the select for 'Client Name'
        // 'Client Name' mapping has target 'name' and options ['name', 'first_name', 'last_name', 'company']
        const selects = screen.getAllByRole('combobox');
        const nameSelect = selects[0];
        
        expect(nameSelect.value).toBe('name');
        
        fireEvent.change(nameSelect, { target: { value: 'company' } });
        expect(nameSelect.value).toBe('company');
    });

    it('displays atomic import policy', () => {
        renderWithRouter(<ImportMappingScreen />);
        expect(screen.getByText(/This import is/)).toBeInTheDocument();
        expect(screen.getByText(/atomic/)).toBeInTheDocument();
    });

    it('triggers import on button click', () => {
        const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
        renderWithRouter(<ImportMappingScreen />);
        
        const importBtn = screen.getByText('Start Atomic Import');
        fireEvent.click(importBtn);
        
        expect(alertMock).toHaveBeenCalledWith("Starting atomic import process...");
        alertMock.mockRestore();
    });
});
