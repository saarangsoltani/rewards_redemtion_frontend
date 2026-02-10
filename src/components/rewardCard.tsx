import { useAppStore } from '@/store/appStore';
import Spinner from './spinner';
import { type Reward } from '@/services/rewardsService';
import { useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

interface RewardCardProps {
  reward: Reward;
}

export default function RewardCard({ reward }: RewardCardProps) {
  const { user, redeemPoints, showToast } = useAppStore(
    useShallow((state) => ({
      user: state.user,
      redeemPoints: state.redeemPoints,
      showToast: state.showToast,
    }))
  );
  const [isRedeeming, setIsRedeeming] = useState(false);
  const canAfford = (user?.rewards_points_balance ?? 0) >= reward.points_cost;

  async function handleRedeem() {
    try {
      setIsRedeeming(true);
      await redeemPoints(reward.id);
      showToast(
        `🎉 You’ve successfully redeemed '${reward.name}' for ${reward.points_cost} points!`
      );
    } catch (err) {
      showToast(`🚫 an error occured while redeeming reward`);
    } finally {
      setIsRedeeming(false);
    }
  }
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-4/3 overflow-hidden">
        <img
          src={reward.image_url_full}
          alt={reward.name}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <span className="mb-2 inline-block rounded-md bg-violet-50 px-2 py-1 text-xs font-medium text-indigo-500">
              Gift Card
            </span>
            <h3 className="line-clamp-1 font-bold text-gray-900">{reward.name}</h3>
            <p className="mt-2 mb-6 line-clamp-2 min-h-10 text-sm text-gray-600">
              {reward.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-indigo-500">{reward.points_cost} pts</span>
          {
            <button
              onClick={handleRedeem}
              disabled={!canAfford || isRedeeming || !reward.available}
              className={`relative overflow-hidden rounded-xl px-6 py-2.5 text-sm font-bold transition-all duration-200 ${
                canAfford && reward.available
                  ? 'cursor-pointer bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 active:scale-95'
                  : 'cursor-not-allowed bg-gray-200 text-gray-400 opacity-50'
              }`}
              data-testid="redeem-button"
            >
              <div className="relative z-10 flex items-center gap-2">
                {isRedeeming ? (
                  <>
                    <Spinner size="sm" />
                    <span>Processing</span>
                  </>
                ) : !reward.available ? (
                  'Out of stock'
                ) : canAfford ? (
                  <span>Redeem</span>
                ) : (
                  <span>Insufficient Points</span>
                )}
              </div>
            </button>
          }
        </div>
      </div>
    </div>
  );
}
