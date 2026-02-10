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
    }, {
        id: 2,
        name: 'Reward 2',
        description: 'Another test reward',
        points_cost: 200,
        qty_available: 3,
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
        redeemed_at: '2 hours ago',
        created_at: '2026-02-10T21:03:11.475Z',
        updated_at: '2026-02-10T21:03:11.475Z',
        reward: rewards[0],
    },
    {
        id: 12,
        user_id: 1,
        reward_id: 2,
        points_consumed: 200,
        redeemed_at: '3 hours ago',
        created_at: '2026-02-10T21:02:11.475Z',
        updated_at: '2026-02-10T21:02:11.475Z',
        reward: rewards[1],
    }
]
