import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import BackendHealthAlert from './BackendHealthAlert';

// Mock fetch
global.fetch = vi.fn();

describe('BackendHealthAlert', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        fetch.mockClear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should not render when backend is healthy', async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ status: 'ok' }),
        });

        await act(async () => {
            render(<BackendHealthAlert />);
        });

        expect(screen.queryByText(/BACKEND OFFLINE/i)).not.toBeInTheDocument();
    });

    it('should render when backend is unhealthy (fetch fails)', async () => {
        fetch.mockRejectedValueOnce(new Error('Fetch failed'));

        await act(async () => {
            render(<BackendHealthAlert />);
        });

        expect(screen.getByText(/BACKEND OFFLINE/i)).toBeInTheDocument();
    });

    it('should render when backend returns non-ok status', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 500,
        });

        await act(async () => {
            render(<BackendHealthAlert />);
        });

        expect(screen.getByText(/BACKEND OFFLINE/i)).toBeInTheDocument();
    });

    it('should re-check health after interval', async () => {
        // Initial healthy
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ status: 'ok' }),
        });

        await act(async () => {
            render(<BackendHealthAlert />);
        });

        expect(screen.queryByText(/BACKEND OFFLINE/i)).not.toBeInTheDocument();

        // After 30 seconds, it should check again - now return unhealthy
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 500,
        });

        await act(async () => {
            vi.advanceTimersByTime(30000);
        });

        expect(screen.getByText(/BACKEND OFFLINE/i)).toBeInTheDocument();
    });
});
