import { create } from 'zustand'
import { persist } from "zustand/middleware"

interface User {
    email: string;
    rewards_points_balance: string;
}

interface Reward {
    id: number;
    name: string;
    description: string;
    points_cost: number;
    full_image_url: string;
    image_url: string;
}

interface AppState {
    user: User | null;
    rewards: Reward[];
    setUser: (user: User) => void;
    clearSession: () => void;

    setRewards: (rewards: Reward[]) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            user: null,

            rewards: [],

            setUser: (user) => {
                set({ user });
            },

            clearSession: () => {
                localStorage.removeItem('thanxrewards_token');
                set({ user: null });
            },


            setRewards: (rewards) => set({ rewards }),
        }),
        {
            name: 'thanxrewards',
            partialize: (state) => ({
                user: state.user,
            }),
        }
    )
)