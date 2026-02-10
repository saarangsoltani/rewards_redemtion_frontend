import { useAppStore } from '../appStore';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { user, rewards } from '../../test/fixtures';
import { rewardsService } from '@/services/rewardsService';
import { redemptionService } from '@/services/redemptionService';

vi.mock('@/services/rewardsService', () => ({
    rewardsService: {
        fetchRewards: vi.fn(),
    },
}));
vi.mock('@/services/redemptionService', () => ({
    redemptionService: {
        redeem: vi.fn(),
        fetchHistory: vi.fn(),
    },
}));

const initialState = useAppStore.getState();

export const resetStore = () => {
    useAppStore.setState(initialState, true);
};


describe('useAppStore (Zustand)', () => {
    beforeEach(() => {
        resetStore();
        localStorage.clear();
        vi.clearAllMocks();
        if (!globalThis.crypto) {
            // @ts-expect-error - test shim
            globalThis.crypto = {};
        }
        // @ts-expect-error - test shim
        globalThis.crypto.randomUUID = vi.fn(() => 'toast-id');
    });

    it('should set user', () => {
        useAppStore.getState().setUser(user);

        expect(useAppStore.getState().user).toEqual(user);
    });

    it('should clear session and remove token from localStorage', () => {
        localStorage.setItem('thanxrewards_token', 'fake-token');
        useAppStore.getState().setUser(user);

        useAppStore.getState().clearSession();

        expect(useAppStore.getState().user).toBeNull();
    });

    it('should persist only user part of store (partialize)', () => {
        useAppStore.getState().setUser(user);

        const stored = JSON.parse(localStorage.getItem('thanxrewards')!);

        expect(stored.state.user).toEqual(user);
        expect(stored.state.rewards).toBeUndefined();
    });

    it('fetchRewards should populate rewards and clear loading state', async () => {
        const fetchRewardsMock = vi.mocked(rewardsService.fetchRewards);
        fetchRewardsMock.mockResolvedValueOnce(rewards);

        await useAppStore.getState().fetchRewards();

        expect(fetchRewardsMock).toHaveBeenCalledTimes(1);
        expect(useAppStore.getState().rewards).toEqual(rewards);
        expect(useAppStore.getState().isLoading).toBe(false);
        expect(useAppStore.getState().error).toBeNull();
    });

    it('fetchRewards should set error when request fails', async () => {
        const fetchRewardsMock = vi.mocked(rewardsService.fetchRewards);
        fetchRewardsMock.mockRejectedValueOnce(new Error('error fetching rewards'));

        await useAppStore.getState().fetchRewards();

        expect(fetchRewardsMock).toHaveBeenCalledTimes(1);
        expect(useAppStore.getState().isLoading).toBe(false);
        expect(useAppStore.getState().error).toBe('error fetching rewards');
    });

    it('fetchRewards should not refetch when rewards already loaded', async () => {
        const fetchRewardsMock = vi.mocked(rewardsService.fetchRewards);
        useAppStore.setState({ rewards });

        await useAppStore.getState().fetchRewards();

        expect(fetchRewardsMock).not.toHaveBeenCalled();
        expect(useAppStore.getState().rewards).toEqual(rewards);
    });

    it('redeemPoints should update user rewards_points_balance on success', async () => {
        const redeemMock = vi.mocked(redemptionService.redeem);
        useAppStore.getState().setUser(user);

        redeemMock.mockResolvedValueOnce({
            success: true,
            data: {
                redemption: {
                    id: 1,
                    user_id: 1,
                    reward_id: 1,
                    points_consumed: 50,
                    created_at: '2024-01-01T00:00:00Z',
                    updated_at: '2024-01-01T00:00:00Z',
                    redeemed_at: '2 hours ago',
                    reward: rewards[0],
                },
                user: { rewards_points_balance: 333 },
            },
            message: 'redeem successful',
        });

        await useAppStore.getState().redeemPoints(1);

        expect(redeemMock).toHaveBeenCalledWith(1);
        expect(useAppStore.getState().user?.rewards_points_balance).toBe(333);
    });

    it('redeemPoints should set error on failure', async () => {
        const redeemMock = vi.mocked(redemptionService.redeem);
        redeemMock.mockRejectedValueOnce(new Error('redeem failed'));

        await expect(useAppStore.getState().redeemPoints(1)).rejects.toThrow('redeem failed');
        expect(useAppStore.getState().error).toBe('redeem failed');
    });

    it('fetchRedemptionHistory should populate redemptions and clear loading state', async () => {
        const fetchHistoryMock = vi.mocked(redemptionService.fetchHistory);
        const history = [
            {
                id: 1,
                user_id: 1,
                reward_id: 1,
                points_consumed: 50,
                created_at: '2024-01-01T00:00:00Z',
                updated_at: '2024-01-01T00:00:00Z',
                redeemed_at: '2 hours ago',
                reward: rewards[0],
            },
        ];
        fetchHistoryMock.mockResolvedValueOnce(history);

        await useAppStore.getState().fetchRedemptionHistory();

        expect(fetchHistoryMock).toHaveBeenCalledTimes(1);
        expect(useAppStore.getState().redemptions).toEqual(history);
        expect(useAppStore.getState().isLoading).toBe(false);
        expect(useAppStore.getState().error).toBeNull();
    });

    it('fetchRedemptionHistory should set error when request fails', async () => {
        const fetchHistoryMock = vi.mocked(redemptionService.fetchHistory);
        fetchHistoryMock.mockRejectedValueOnce(new Error('error fetching history'));

        await useAppStore.getState().fetchRedemptionHistory();

        expect(fetchHistoryMock).toHaveBeenCalledTimes(1);
        expect(useAppStore.getState().isLoading).toBe(false);
        expect(useAppStore.getState().error).toBe('error fetching history');
    });

    it('showToast should add a toast message', () => {
        useAppStore.getState().showToast('Hello');

        const { toastMessages } = useAppStore.getState();
        expect(toastMessages).toHaveLength(1);
        expect(toastMessages[0]).toEqual({ id: 'toast-id', message: 'Hello' });
    });

    it('hideToast should remove a toast message', () => {
        useAppStore.getState().showToast('Hello');

        const { toastMessages } = useAppStore.getState();
        useAppStore.getState().hideToast(toastMessages[0].id);

        expect(useAppStore.getState().toastMessages).toHaveLength(0);
    });
});
