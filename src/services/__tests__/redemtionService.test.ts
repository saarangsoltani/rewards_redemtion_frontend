import { describe, it, expect, vi, beforeEach } from 'vitest';
import { redemptionService, type RedeemResponse } from '../redemptionService';
import { api } from '../api';
import { redemptions } from '../../test/fixtures';

vi.mock('../api', () => ({
    api: {
        post: vi.fn(),
    },
}));
const redempResponse: RedeemResponse = {
    success: true,
    data: {
        redemption: redemptions[0],
        user: {
            rewards_points_balance: 500
        },
    },
    message: "redeem successful"
}
describe('redemptionService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('redeem', () => {
        it('calls api.post with correct endpoint and payload', async () => {
            (api.post as any).mockResolvedValueOnce(redempResponse);

            const result = await redemptionService.redeem(1);

            expect(api.post).toHaveBeenCalledWith('/redemptions', { reward_id: 1 });
            expect(result).toEqual(redempResponse);
        });

        it('returns redemption response on success', async () => {
            (api.post as any).mockResolvedValueOnce(redempResponse);

            const result = await redemptionService.redeem(1);

            expect(result).toEqual(redempResponse);
        });

        it('throws error when request fails', async () => {
            const error = new Error('HTTP error! status: 500');
            (api.post as any).mockRejectedValueOnce(error);

            await expect(redemptionService.redeem(1)).rejects.toThrow(
                'HTTP error! status: 500'
            );
        });

        it('handles network errors', async () => {
            (api.post as any).mockRejectedValueOnce(new Error('Network error'));

            await expect(redemptionService.redeem(2)).rejects.toThrow('Network error');
        });
    });
});
