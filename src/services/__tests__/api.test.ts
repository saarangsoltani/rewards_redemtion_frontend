// src/services/__tests__/api.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { api } from '../api';

// Mock fetch globally
globalThis.fetch = vi.fn();

describe('ApiService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    describe('request method', () => {
        it('makes a GET request successfully', async () => {
            const mockData = { id: '1', name: 'Test' };

            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => mockData,
            });

            const result = await api.get('/users/1');

            expect(fetch).toHaveBeenCalledWith(
                '/api/v1/users/1',
                expect.objectContaining({
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                })
            );
            expect(result).toEqual(mockData);
        });

        it('makes a POST request with body', async () => {
            const mockResponse = { success: true };
            const postData = { email: 'user1@thanx.com', password: 'test123' };

            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await api.post('/auth/login', postData);

            expect(fetch).toHaveBeenCalledWith(
                '/api/v1/auth/login',
                expect.objectContaining({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(postData),
                })
            );
            expect(result).toEqual(mockResponse);
        });

        it('makes a POST request without body', async () => {
            const mockResponse = { success: true };

            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await api.post('/auth/logout');

            expect(fetch).toHaveBeenCalledWith(
                '/api/v1/auth/logout',
                expect.objectContaining({
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                })
            );
            expect(result).toEqual(mockResponse);
        });

        it('includes Authorization header when token exists', async () => {
            const mockToken = 'test-token-123';
            localStorage.setItem('thanxrewards_token', mockToken);

            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => ({}),
            });

            await api.get('/protected-route-like-redemption-history');

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        'Authorization': `Bearer ${mockToken}`,
                    }),
                })
            );
        });

        it('does not include Authorization header when no token', async () => {
            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => ({}),
            });

            await api.get('/public-route-like-login');

            const callArgs = (fetch as any).mock.calls[0][1];
            expect(callArgs.headers.Authorization).toBeUndefined();
        });

        it('throws error when response is not ok', async () => {
            (fetch as any).mockResolvedValueOnce({
                ok: false,
                status: 401,
            });

            await expect(api.get('/rewards')).rejects.toThrow('HTTP error! status: 401');
        });

        it('handles network errors', async () => {
            (fetch as any).mockRejectedValueOnce(new Error('Network error'));

            await expect(api.get('/rewards')).rejects.toThrow('Network error');
        });

        it('stringifies body when provided', async () => {
            const body = { email: 'user1@thanx.com', other: 'something else' };

            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => ({ success: true }),
            });

            await api.post('/rewards', body);

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    body: JSON.stringify(body),
                })
            );
        });

        it('merges custom headers with default headers', async () => {
            (fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => ({}),
            });

            await api.request('/rewards', {
                headers: {
                    'X-Custom-Header': 'custom-value',
                },
            });

            expect(fetch).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    headers: expect.objectContaining({
                        'Content-Type': 'application/json',
                        'X-Custom-Header': 'custom-value',
                    }),
                })
            );
        });
    });
});
