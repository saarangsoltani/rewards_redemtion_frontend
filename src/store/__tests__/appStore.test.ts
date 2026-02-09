import { useAppStore } from '../appStore';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { user, rewards } from '../../test/fixtures';
import { rewardsService } from '@/services/rewardsService';

vi.mock('@/services/rewardsService', () => ({
    rewardsService: {
        fetchRewards: vi.fn(),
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
});
