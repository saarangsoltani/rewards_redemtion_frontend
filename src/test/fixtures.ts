import type { User } from "@/services/authService";
import type { Reward } from "@/services/rewardsService";
import type { Redemption } from "@/services/redemptionService";

export const user: User = {
    email: 'test1@thanx.com',
    rewards_points_balance: 100,
};

export const rewards: Reward[] = [
    {
        id: 1,
        name: 'Reward 1',
        description: 'Test reward',
        points_cost: 50,
        qty_available: 10,
        available: true,
        image_url_full: 'https://example.com/images/reward.png',
        image_url: '/images/reward.png',
    },
];

export const redemptions: Redemption[] = [
    {
        id: 1,
        user_id: 1,
        reward_id: 1,
        points_consumed: 50,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
    }
]
