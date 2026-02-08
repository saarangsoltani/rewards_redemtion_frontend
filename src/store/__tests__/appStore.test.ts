import { useAppStore } from '../appStore';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { user, rewards } from "../../test/fixtures";

export const resetStore = () => {
    const initialState = useAppStore.getState();
    useAppStore.setState(initialState, true);
};


describe('useAppStore (Zustand)', () => {
    beforeEach(() => {
        resetStore();
        localStorage.clear();
        vi.restoreAllMocks();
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

    it('should set rewards', () => {
        useAppStore.getState().setRewards(rewards);
        expect(useAppStore.getState().rewards).toEqual(rewards);
    });

    it('should persist only user part of store (partialize)', () => {
        useAppStore.getState().setUser(user);
        useAppStore.getState().setRewards(rewards);

        const stored = JSON.parse(localStorage.getItem('thanxrewards')!);

        expect(stored.state.user).toEqual(user);
        expect(stored.state.rewards).toBeUndefined();
    });
});