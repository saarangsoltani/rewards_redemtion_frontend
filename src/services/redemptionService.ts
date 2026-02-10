import { api } from './api';
import type { Reward } from './rewardsService';

export interface Redemption {
    id: number;
    user_id: number;
    reward_id: number;
    points_consumed: number;
    created_at: string;
    updated_at: string;
    redeemed_at: string;
    reward: Reward
}

export interface RedeemResponse {
    success: boolean;
    data: {
        redemption: Redemption;
        user: {
            rewards_points_balance: number;
        };
    };
    message: string;
}

type RedemptionHistoryResponse = Redemption[];

export const redemptionService = {
    redeem: (reward_id: number) => api.post<RedeemResponse>('/redemptions', { reward_id }),
    fetchHistory: () => api.get<RedemptionHistoryResponse>('/redemptions')
};
