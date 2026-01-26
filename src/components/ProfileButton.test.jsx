import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProfileButton from './ProfileButton';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

const renderWithRouter = (ui) => {
    return render(
        <MemoryRouter>
            {ui}
        </MemoryRouter>
    );
};

describe('ProfileButton', () => {
    it('renders the profile icon', () => {
        renderWithRouter(<ProfileButton />);
        expect(screen.getByTitle('Profile & Settings')).toBeInTheDocument();
    });

    it('toggles dropdown on click', () => {
        renderWithRouter(<ProfileButton />);
        
        const button = screen.getByTitle('Profile & Settings');
        fireEvent.click(button);
        
        expect(screen.getByText('Settings')).toBeInTheDocument();
        expect(screen.getByText('Accounting')).toBeInTheDocument();
        
        fireEvent.click(button);
        expect(screen.queryByText('Settings')).not.toBeInTheDocument();
    });

    it('navigates to ledger when Accounting is clicked', () => {
        renderWithRouter(<ProfileButton />);
        
        fireEvent.click(screen.getByTitle('Profile & Settings'));
        
        const accountingBtn = screen.getByText('Accounting');
        fireEvent.click(accountingBtn);
        
        expect(mockNavigate).toHaveBeenCalledWith('/ledger');
        expect(screen.queryByText('Accounting')).not.toBeInTheDocument();
    });

    it('navigates to settings when Settings is clicked', () => {
        renderWithRouter(<ProfileButton />);
        
        fireEvent.click(screen.getByTitle('Profile & Settings'));
        
        const settingsBtn = screen.getByText('Settings');
        fireEvent.click(settingsBtn);
        
        expect(mockNavigate).toHaveBeenCalledWith('/settings');
    });
});
