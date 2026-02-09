import { useAppStore } from '@/store/appStore';
import { Info } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { useEffect, useMemo } from 'react';
import Spinner from '@/components/spinner';
import RewardCard from '@/components/rewardCard';

import { useState } from 'react';
export default function Home() {
  const { rewards, user, error, isLoading, fetchRewards } = useAppStore(
    useShallow((state) => ({
      rewards: state.rewards,
      user: state.user,
      error: state.error,
      isLoading: state.isLoading,
      fetchRewards: state.fetchRewards,
    }))
  );
  const [showAffordableOnly, setShowAffordableOnly] = useState(false);

  const displayedRewards = useMemo(() => {
    if (!showAffordableOnly) return rewards;

    return rewards.filter(
      (reward) => reward.available && reward.points_cost <= (user?.rewards_points_balance || 0)
    );
  }, [rewards, showAffordableOnly, user?.rewards_points_balance]);

  useEffect(() => {
    fetchRewards();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" centered={true} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-red-500">Error: {error}</div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <header>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Welcome back!</h1>
        <p className="text-gray-600">
          Explore a wide range of rewards and redeem the ones your points qualify for. Rewards that
          need more points will be unavailable until you earn more.
        </p>
      </header>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Current Rewards</h2>
            <span className="text-sm">
              {showAffordableOnly
                ? ` (${displayedRewards.length} redeemable · ${rewards.length - displayedRewards.length} hidden)`
                : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={showAffordableOnly}
                onChange={(e) => setShowAffordableOnly(e.target.checked)}
              />
              <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-indigo-600 peer-focus:ring-4 peer-focus:ring-indigo-300 peer-focus:outline-none after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
              <span className="ms-3 text-sm font-medium text-gray-900">
                Only show rewards I can redeem
              </span>
            </label>

            <div className="group relative">
              <Info className="size-5 cursor-help text-gray-400 hover:text-gray-600" />
              <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 hidden w-56 -translate-x-1/2 rounded-lg bg-gray-900 px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100">
                Hides rewards that are out of stock or cost more than your current balance
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {displayedRewards.map((reward) => (
            <RewardCard key={reward.id} reward={reward} />
          ))}
        </div>
      </section>
    </div>
  );
}
