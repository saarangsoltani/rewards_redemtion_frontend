import { create } from 'zustand'
import { persist } from "zustand/middleware"
import { rewardsService, type Reward } from '@/services/rewardsService';
import { redemptionService, type Redemption } from '@/services/redemptionService';
import { type User } from "@/services/authService";
import { redemptions } from '@/test/fixtures';

export interface ToastMessage {
    id: string;
    message: string;
}

interface AppState {
    user: User | null;
    rewards: Reward[];
    redemptions: Redemption[];
    isLoading: boolean;
    error: string | null;
    toastMessages: ToastMessage[];

    showToast: (msg: string) => void;
    hideToast: (id: string) => void;
    setUser: (user: User) => void;
    clearSession: () => void;

    fetchRewards: () => Promise<void>;
    redeemPoints: (rewardId: number) => Promise<void>;
    fetchRedemptionHistory: () => Promise<void>;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            user: null,
            rewards: [],
            redemptions: [],
            isLoading: false,
            error: null,
            toastMessages: [],
            isToastVisible: false,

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
                        error: err instanceof Error ? err.message : 'An error occured while fetching available rewards',
                        isLoading: false
                    });
                }
            },
            redeemPoints: async (rewardId) => {
                try {
                    const response = await redemptionService.redeem(rewardId);
                    const updatedBalance = response.data.user.rewards_points_balance;
                    const currentUser = get().user;

                    if (currentUser) {
                        set({
                            user: { ...currentUser, rewards_points_balance: updatedBalance },
                        });
                    } else {
                    }
                } catch (err) {
                    set({
                        error: err instanceof Error ? err.message : 'An error occurred while redeeming reward',
                    });
                    throw err;
                }
            },
            fetchRedemptionHistory: async () => {
                set({ isLoading: true, error: null });
                try {
                    const response = await redemptionService.fetchHistory();
                    set({ redemptions: response, isLoading: false });
                } catch (err) {
                    set({
                        error: err instanceof Error ? err.message : 'An error occured while fetching available rewards',
                        isLoading: false
                    });
                }
            },
            showToast: (message) => {
                const id = crypto.randomUUID();
                set((state) => ({
                    toastMessages: [...state.toastMessages, { id, message }],
                }));
            },
            hideToast: (id: string) => {
                set((state) => {
                    return { toastMessages: state.toastMessages.filter(t => t.id !== id) }
                });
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
