import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import NewCampaignScreen from './NewCampaignScreen';
import { api } from '../services/api';

// Mock API
vi.mock('../services/api', () => ({
    api: {
        previewAudience: vi.fn(),
        createCampaign: vi.fn(),
        executeCampaign: vi.fn()
    }
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

describe('NewCampaignScreen', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        api.previewAudience.mockResolvedValue({ count: 10, samples: ['John', 'Jane', 'Bob'] });
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders correctly', async () => {
        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        expect(screen.getByText('Broadcast')).toBeInTheDocument();
        expect(screen.getByText('1. Recipients')).toBeInTheDocument();
        
        await waitFor(() => {
            expect(api.previewAudience).toHaveBeenCalledWith('ALL', 'WHATSAPP');
        });
        expect(screen.getByText(/Targeting 10 active leads/i)).toBeInTheDocument();
    });

    it('changes channel', async () => {
        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        const emailBtn = screen.getByText('Email').closest('button');
        fireEvent.click(emailBtn);

        await waitFor(() => {
            expect(api.previewAudience).toHaveBeenCalledWith('ALL', 'EMAIL');
        });
    });

    it('shows custom query input when Custom is selected', async () => {
        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        const customBtn = screen.getByText('Custom').closest('button');
        fireEvent.click(customBtn);

        const input = screen.getByPlaceholderText(/e.g. 'Customers in Dublin'/i);
        expect(input).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'Dublin' } });

        // Debounce is 300ms, so we wait
        await waitFor(() => {
            expect(api.previewAudience).toHaveBeenCalledWith('Dublin', 'WHATSAPP');
        }, { timeout: 2000 });
    });

    it('debounces custom query search', async () => {
        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('Custom').closest('button'));
        
        const input = await screen.findByPlaceholderText(/e.g. 'Customers in Dublin'/i);

        fireEvent.change(input, { target: { value: 'Dublin' } });

        // Debounce is 300ms, so we wait long enough
        await waitFor(() => {
            expect(api.previewAudience).toHaveBeenCalledWith('Dublin', 'WHATSAPP');
        }, { timeout: 2000 });
    });

    it('does not crash when navigating back (ReferenceError check)', async () => {
        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        const backBtn = screen.getByText('arrow_back_ios').closest('button');
        fireEvent.click(backBtn);

        expect(mockNavigate).toHaveBeenCalledWith(-1);
    });

    it('sends campaign after confirmation', async () => {
        api.createCampaign.mockResolvedValue({ id: 1 });
        api.executeCampaign.mockResolvedValue({ success: true });

        render(
            <MemoryRouter>
                <NewCampaignScreen />
            </MemoryRouter>
        );

        const sendBtn = screen.getByText('Send Broadcast').closest('button');
        const input = screen.getByPlaceholderText('EXECUTE');
        
        fireEvent.change(input, { target: { value: 'EXECUTE' } });
        expect(sendBtn).not.toBeDisabled();
        
        fireEvent.click(sendBtn);

        await waitFor(() => {
            expect(api.createCampaign).toHaveBeenCalled();
            expect(api.executeCampaign).toHaveBeenCalledWith(1);
            expect(mockNavigate).toHaveBeenCalledWith('/marketing');
        });
    });
});
