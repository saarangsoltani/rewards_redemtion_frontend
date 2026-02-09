import { describe, it, expect, vi, beforeEach } from 'vitest';
import { rewardsService } from '../rewardsService';
import { api } from '../api';
import { rewards } from '../../test/fixtures';

vi.mock('../api', () => ({
    api: {
        get: vi.fn(),
    },
}));

describe('rewardsService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('fetchRewards', () => {
        it('calls api.get with correct endpoint', async () => {
            (api.get as any).mockResolvedValueOnce(rewards);

            const result = await rewardsService.fetchRewards();

            expect(api.get).toHaveBeenCalledWith('/rewards');
            expect(result).toEqual(rewards);
        });

        it('returns rewards list on success', async () => {
            const mockRewards = [
                { ...rewards[0], id: 10, name: 'Reward 10' },
                { ...rewards[0], id: 11, name: 'Reward 11' },
            ];

            (api.get as any).mockResolvedValueOnce(mockRewards);

            const result = await rewardsService.fetchRewards();

            expect(result).toEqual(mockRewards);
        });

        it('throws error when request fails', async () => {
            const error = new Error('HTTP error! status: 500');
            (api.get as any).mockRejectedValueOnce(error);

            await expect(rewardsService.fetchRewards()).rejects.toThrow(
                'HTTP error! status: 500'
            );
        });

        it('handles network errors', async () => {
            (api.get as any).mockRejectedValueOnce(new Error('Network error'));

            await expect(rewardsService.fetchRewards()).rejects.toThrow('Network error');
        });
    });
});
