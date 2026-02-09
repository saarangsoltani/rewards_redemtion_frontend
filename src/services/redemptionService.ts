import { api } from './api';

export interface Redemption {
    id: number;
    user_id: number;
    reward_id: number;
    points_consumed: number;
    created_at: string;
    updated_at: string;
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

export const redemptionService = {
    redeem: (reward_id: number) => api.post<RedeemResponse>('/redemptions', { reward_id }),
};
