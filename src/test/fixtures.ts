import type { User } from "@/services/authService";
import type { Reward } from "@/services/rewardsService";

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