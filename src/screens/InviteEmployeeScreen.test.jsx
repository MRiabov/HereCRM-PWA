import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import InviteEmployeeScreen from './InviteEmployeeScreen';
import { useSettings } from '../context/SettingsContext';

// Mock SettingsContext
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

describe('InviteEmployeeScreen', () => {
    const mockSettings = {
        invite_code: 'TESTCODE',
        seat_count: 5,
        employee_count: 2
    };

    beforeEach(() => {
        vi.clearAllMocks();
        useSettings.mockReturnValue({
            settings: mockSettings,
            loading: false
        });
        
        // Mock navigator.clipboard
        Object.assign(navigator, {
            clipboard: {
                writeText: vi.fn().mockImplementation(() => Promise.resolve()),
            },
        });

        // Mock navigator.share
        Object.assign(navigator, {
            share: vi.fn().mockImplementation(() => Promise.resolve()),
        });
    });

    it('renders loading state initially', () => {
        useSettings.mockReturnValue({
            loading: true
        });
        render(
            <MemoryRouter>
                <InviteEmployeeScreen />
            </MemoryRouter>
        );
        expect(document.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('renders invite code and seat info correctly', () => {
        render(
            <MemoryRouter>
                <InviteEmployeeScreen />
            </MemoryRouter>
        );

        expect(screen.getByText('TESTCODE')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument(); // Total Seats
        expect(screen.getByText('2')).toBeInTheDocument(); // Active Team
        expect(screen.getByText(/3 seats available/)).toBeInTheDocument();
    });

    it('copies code to clipboard when copy button clicked', async () => {
        render(
            <MemoryRouter>
                <InviteEmployeeScreen />
            </MemoryRouter>
        );

        const copyBtn = screen.getByText('content_copy').closest('button');
        fireEvent.click(copyBtn);

        expect(navigator.clipboard.writeText).toHaveBeenCalledWith('TESTCODE');
        
        // Check if button icon changed to check
        expect(screen.getByText('check')).toBeInTheDocument();
    });

    it('triggers share dialog when share button clicked', async () => {
        render(
            <MemoryRouter>
                <InviteEmployeeScreen />
            </MemoryRouter>
        );

        const shareBtn = screen.getByText('Share Invitation Code');
        fireEvent.click(shareBtn);

        expect(navigator.share).toHaveBeenCalledWith(expect.objectContaining({
            text: expect.stringContaining('TESTCODE')
        }));
    });

    it('falls back to copy if share not supported', async () => {
        delete navigator.share;
        
        render(
            <MemoryRouter>
                <InviteEmployeeScreen />
            </MemoryRouter>
        );

        const shareBtn = screen.getByText('Share Invitation Code');
        fireEvent.click(shareBtn);

        expect(navigator.clipboard.writeText).toHaveBeenCalledWith('TESTCODE');
    });
});
