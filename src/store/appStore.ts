import { create } from 'zustand'
import { persist } from "zustand/middleware"
import { rewardsService, type Reward } from '@/services/rewardsService';
import { type User } from "@/services/authService";
interface AppState {
    isLoading: boolean;
    error: string | null;
    user: User | null;
    rewards: Reward[];
    setUser: (user: User) => void;
    clearSession: () => void;

    fetchRewards: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            isLoading: false,
            error: null,
            user: null,
            rewards: [],

            setUser: (user) => {
                set({ user });
            },

            clearSession: () => {
                localStorage.removeItem('thanxrewards_token');
                set({ user: null });
            },

            fetchRewards: async () => {
                // Cache check: Skip if we have already loaded the rewards
                if (get().rewards.length > 0) return;

                set({ isLoading: true, error: null });

                try {
                    const data = await rewardsService.fetchRewards();
                    set({ rewards: data, isLoading: false });
                } catch (err) {
                    set({
                        error: err instanceof Error ? err.message : 'An error occurrea while fetching available rewards',
                        isLoading: false
                    });
                }
            }
        }),
        {
            name: 'thanxrewards',
            partialize: (state) => ({
                user: state.user,
            }),
        }
    )
)