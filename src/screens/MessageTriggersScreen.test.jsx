import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import MessageTriggersScreen from './MessageTriggersScreen';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';
import { BrowserRouter } from 'react-router-dom';

// Mock React Router
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

// Mock Clerk
vi.mock('@clerk/clerk-react', () => ({
    useClerk: vi.fn(),
}));

// Mock SettingsContext
vi.mock('../context/SettingsContext', () => ({
    useSettings: vi.fn(),
}));

describe('MessageTriggersScreen', () => {
    const mockSettings = {
        marketing_settings: {
            triggers: {
                jobBooked: true,
                onMyWay: true,
                jobCompleted: false,
                reviewRequest: false,
                quoteFollowup: false
            }
        },
        workflow_quote_followup_delay_hrs: 48,
        workflow_review_request_delay_hrs: 2,
        workflow_review_link: ''
    };

    const mockUpdateSettings = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        
        useClerk.mockReturnValue({
            user: { publicMetadata: { role: 'OWNER' } }
        });

        useSettings.mockReturnValue({
            settings: mockSettings,
            updateSettings: mockUpdateSettings
        });
    });

    it('renders all triggers', () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        expect(screen.getByText('Job Booked')).toBeInTheDocument();
        expect(screen.getByText('On My Way')).toBeInTheDocument();
        expect(screen.getByText('Job Completed')).toBeInTheDocument();
        expect(screen.getByText('Smart Quote Follow-up')).toBeInTheDocument();
        expect(screen.getByText('Review Request')).toBeInTheDocument();
    });

    it('shows configuration when Smart Quote Follow-up is enabled', async () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        // Initially delay input should not be visible
        expect(screen.queryByTestId('quote-followup-delay')).not.toBeInTheDocument();

        const quoteFollowupToggle = screen.getByTestId('quote-followup-toggle');
        fireEvent.click(quoteFollowupToggle);

        // Now it should be visible
        expect(screen.getByTestId('quote-followup-delay')).toBeInTheDocument();
        expect(screen.getByDisplayValue('48')).toBeInTheDocument();
    });

    it('shows configuration when Review Request is enabled', () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        const reviewToggle = screen.getByTestId('review-request-toggle');
        fireEvent.click(reviewToggle);

        expect(screen.getByTestId('review-request-delay')).toBeInTheDocument();
        expect(screen.getByTestId('review-request-link')).toBeInTheDocument();
    });

    it('handles delay input changes', () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        const quoteFollowupToggle = screen.getByTestId('quote-followup-toggle');
        fireEvent.click(quoteFollowupToggle);

        const delayInput = screen.getByTestId('quote-followup-delay');
        fireEvent.change(delayInput, { target: { value: '72' } });

        expect(mockUpdateSettings).toHaveBeenCalledWith({ workflow_quote_followup_delay_hrs: 72 });
    });

    it('handles review link changes', () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        const reviewToggle = screen.getByTestId('review-request-toggle');
        fireEvent.click(reviewToggle);

        const linkInput = screen.getByTestId('review-request-link');
        fireEvent.change(linkInput, { target: { value: 'https://g.page/mybusiness' } });

        expect(mockUpdateSettings).toHaveBeenCalledWith({ workflow_review_link: 'https://g.page/mybusiness' });
    });

    it('saves all settings when Save is clicked', async () => {
        render(
            <BrowserRouter>
                <MessageTriggersScreen />
            </BrowserRouter>
        );

        const saveButton = screen.getByText('Save');
        fireEvent.click(saveButton);

        expect(mockUpdateSettings).toHaveBeenCalledWith(expect.objectContaining({
            marketing_settings: expect.objectContaining({
                triggers: expect.objectContaining({
                    jobBooked: true
                })
            }),
            workflow_auto_review_requests: false,
            workflow_auto_quote_followup: false
        }));
    });
});
