import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from '../authService';
import { api } from '../api';

// Mock the api module
vi.mock('../api', () => ({
    api: {
        post: vi.fn(),
    },
}));

describe('authService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('login', () => {
        it('calls api.post with correct endpoint and credentials', async () => {
            const credentials = {
                email: 'test1@thanx.com',
                password: 'password123',
            };

            const mockResponse = {
                token: 'test-token-abc123',
                user: {
                    id: '1',
                    email: 'test1@thanx.com',
                    rewards_points_balance: '100',
                },
            };

            (api.post as any).mockResolvedValueOnce(mockResponse);

            const result = await authService.login(credentials);

            expect(api.post).toHaveBeenCalledWith('/auth/login', credentials);
            expect(result).toEqual(mockResponse);
        });

        it('returns user data with token on successful login', async () => {
            const credentials = {
                email: 'test1@thanx.com',
                password: 'password123',
            };

            const mockResponse = {
                token: 'jwt-token-here',
                user: {
                    id: '42',
                    email: 'test1@thanx.com',
                    rewards_points_balance: '250',
                },
            };

            (api.post as any).mockResolvedValueOnce(mockResponse);

            const result = await authService.login(credentials);

            expect(result.token).toBe('jwt-token-here');
            expect(result.user.id).toBe('42');
            expect(result.user.email).toBe('test1@thanx.com');
            expect(result.user.rewards_points_balance).toBe('250');
        });

        it('throws error when login fails', async () => {
            const credentials = {
                email: 'user5000@thanx.com',
                password: 'wrong-password',
            };

            const error = new Error('HTTP error! status: 401');
            (api.post as any).mockRejectedValueOnce(error);

            await expect(authService.login(credentials)).rejects.toThrow(
                'HTTP error! status: 401'
            );
        });

        it('handles network errors', async () => {
            const credentials = {
                email: 'test1@thanx.com',
                password: 'password123',
            };

            (api.post as any).mockRejectedValueOnce(new Error('Network error'));

            await expect(authService.login(credentials)).rejects.toThrow('Network error');
        });
    })
});
