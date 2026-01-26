import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import OnboardingScreen from './OnboardingScreen';
import { api } from '../services/api';

// Mock dependencies
vi.mock('../services/api', () => ({
    api: {
        processOnboardingChoice: vi.fn()
    }
}));

const mockReload = vi.fn();
const mockUseUser = vi.fn();
vi.mock('@clerk/clerk-react', () => ({
    useUser: () => mockUseUser(),
}));

describe('OnboardingScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockUseUser.mockReturnValue({
            user: {
                reload: mockReload
            }
        });
        // Mock window.location.href
        delete window.location;
        window.location = { href: '', reload: vi.fn() };
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders the initial choice step', () => {
        render(<OnboardingScreen />);
        expect(screen.getByText('Create a New Business')).toBeInTheDocument();
        expect(screen.getByText('Join a Business')).toBeInTheDocument();
    });

    it('switches to create business step when clicked', () => {
        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Create a New Business'));
        
        expect(screen.getByLabelText('Business Name')).toBeInTheDocument();
        expect(screen.getByText('Create Business')).toBeInTheDocument();
    });

    it('switches to join business step when clicked', () => {
        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Join a Business'));
        
        expect(screen.getByLabelText('Invitation Code')).toBeInTheDocument();
        expect(screen.getByText('Join Business')).toBeInTheDocument();
    });

    it('handles business creation successfully', async () => {
        api.processOnboardingChoice.mockResolvedValue({ status: 'success' });
        mockReload.mockResolvedValue({ publicMetadata: { business_id: 123 } });

        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Create a New Business'));
        
        const input = screen.getByLabelText('Business Name');
        fireEvent.change(input, { target: { value: 'Acme Corp' } });
        
        fireEvent.click(screen.getByText('Create Business'));

        await waitFor(() => {
            expect(api.processOnboardingChoice).toHaveBeenCalledWith({
                choice: 'create',
                business_name: 'Acme Corp'
            });
        });

        await waitFor(() => {
            expect(window.location.href).toBe('/');
        });
    });

    it('handles joining business successfully', async () => {
        api.processOnboardingChoice.mockResolvedValue({ status: 'success' });
        mockReload.mockResolvedValue({ publicMetadata: { business_id: 456 } });

        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Join a Business'));
        
        const input = screen.getByLabelText('Invitation Code');
        fireEvent.change(input, { target: { value: 'INVITE123' } });
        
        fireEvent.click(screen.getByText('Join Business'));

        await waitFor(() => {
            expect(api.processOnboardingChoice).toHaveBeenCalledWith({
                choice: 'join',
                invite_code: 'INVITE123'
            });
        });

        await waitFor(() => {
            expect(window.location.href).toBe('/');
        });
    });

    it('polls for metadata and reloads window if sync takes too long', async () => {
        vi.useFakeTimers();
        api.processOnboardingChoice.mockResolvedValue({ status: 'success' });
        
        // Return no business_id for all attempts
        mockReload.mockResolvedValue({ publicMetadata: {} });

        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Create a New Business'));
        fireEvent.change(screen.getByLabelText('Business Name'), { target: { value: 'Acme Corp' } });
        
        // Use act for the submission
        await act(async () => {
            fireEvent.click(screen.getByText('Create Business'));
        });

        // The first reload should happen almost immediately after choice submission
        // But there is an await api... before it.
        
        // Fast-forward through polling attempts
        for (let i = 0; i < 10; i++) {
            await act(async () => {
                await vi.advanceTimersByTimeAsync(1500);
            });
        }

        expect(mockReload).toHaveBeenCalled();
        expect(window.location.reload).toHaveBeenCalled();
    });

    it('navigates back to choice step from create step', () => {
        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Create a New Business'));
        expect(screen.getByLabelText('Business Name')).toBeInTheDocument();
        
        fireEvent.click(screen.getByText('Back'));
        expect(screen.getByText('Create a New Business')).toBeInTheDocument();
        expect(screen.queryByLabelText('Business Name')).not.toBeInTheDocument();
    });

    it('navigates back to choice step from join step', () => {
        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Join a Business'));
        expect(screen.getByLabelText('Invitation Code')).toBeInTheDocument();
        
        fireEvent.click(screen.getByText('Back'));
        expect(screen.getByText('Join a Business')).toBeInTheDocument();
        expect(screen.queryByLabelText('Invitation Code')).not.toBeInTheDocument();
    });

    it('shows error message when API fails', async () => {
        api.processOnboardingChoice.mockRejectedValue(new Error('Invalid code'));

        render(<OnboardingScreen />);
        fireEvent.click(screen.getByText('Join a Business'));
        
        const input = screen.getByLabelText('Invitation Code');
        fireEvent.change(input, { target: { value: 'WRONG' } });
        
        fireEvent.click(screen.getByText('Join Business'));

        await waitFor(() => {
            expect(screen.getByText('Invalid code')).toBeInTheDocument();
        });
    });
});
