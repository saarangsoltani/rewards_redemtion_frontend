import { api } from './api';

export interface Reward {
    id: number;
    name: string;
    description: string;
    points_cost: number;
    qty_available: number;
    available: boolean;
    image_url_full: string;
    image_url: string;
}

type RewardsResponse = Reward[];

export const rewardsService = {
    fetchRewards: (): Promise<Reward[]> => {
        return api.get<RewardsResponse>('/rewards');
    },
};
