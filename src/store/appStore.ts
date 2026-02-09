import { create } from 'zustand'
import { persist } from "zustand/middleware"
import { rewardsService, type Reward } from '@/services/rewardsService';
import { type User } from "@/services/authService";

export interface ToastMessage {
    id: string;
    message: string;
}

interface AppState {
    user: User | null;
    rewards: Reward[];
    isLoading: boolean;
    error: string | null;
    toastMessages: ToastMessage[];
    showToast: (msg: string) => void;
    hideToast: (id: string) => void;
    setUser: (user: User) => void;
    clearSession: () => void;

    fetchRewards: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            user: null,
            rewards: [],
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
                        error: err instanceof Error ? err.message : 'An error occurrea while fetching available rewards',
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
