import { describe, it, expect, vi, beforeEach } from 'vitest';
import { api, setTokenProvider } from './api';

describe('api service', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
        setTokenProvider(async () => 'test-token');
    });

    it('adds Authorization header to requests', async () => {
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => ({ success: true })
        });

        await api.getDashboardStats();

        expect(global.fetch).toHaveBeenCalledWith(
            expect.any(String),
            expect.objectContaining({
                headers: expect.objectContaining({
                    'Authorization': 'Bearer test-token'
                })
            })
        );
    });

    it('handles successful JSON responses', async () => {
        const mockData = { id: 1, name: 'Test' };
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => mockData
        });

        const result = await api.getJob(1);
        expect(result).toEqual(mockData);
    });

    it('handles API errors with detail message', async () => {
        global.fetch.mockResolvedValue({
            ok: false,
            json: async () => ({ detail: 'Something went wrong' }),
            statusText: 'Internal Server Error'
        });

        await expect(api.getJob(1)).rejects.toThrow('Something went wrong');
    });

    it('handles API validation errors from FastAPI (array detail)', async () => {
        global.fetch.mockResolvedValue({
            ok: false,
            json: async () => ({ detail: [{ msg: 'Invalid field' }] })
        });

        await expect(api.getJob(1)).rejects.toThrow('Invalid field');
    });

    it('falls back to text body when JSON error parsing fails', async () => {
        global.fetch.mockResolvedValue({
            ok: false,
            json: async () => { throw new Error('Not JSON'); },
            text: async () => 'Error Page',
            statusText: 'Forbidden'
        });

        await expect(api.getJob(1)).rejects.toThrow('Error Page');
    });

    it('correctly constructs query parameters for listJobs', async () => {
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => []
        });

        await api.listJobs({ customer_id: 123, employee_id: 456 });

        const url = global.fetch.mock.calls[0][0];
        expect(url).toContain('customer_id=123');
        expect(url).toContain('employee_id=456');
    });

    it('correctly creates a quote', async () => {
        const quoteData = {
            customer_id: 1,
            items: [{ description: 'Test Item', quantity: 1, unit_price: 100 }],
            total_amount: 100
        };

        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => ({ id: 123, ...quoteData })
        });

        const result = await api.createQuote(quoteData);

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/quotes/'),
            expect.objectContaining({
                method: 'POST',
                body: JSON.stringify(quoteData)
            })
        );
        expect(result).toEqual({ id: 123, ...quoteData });
    });
});
