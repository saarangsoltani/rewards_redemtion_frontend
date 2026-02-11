import { useAppStore } from '@/store/appStore';
import { ArrowRight, Star, Clock } from 'lucide-react';
import { Link } from 'wouter';
import { useEffect, useMemo } from 'react';
import Spinner from '@/components/spinner';
import RewardCard from '@/components/rewardCard';
import StatsCard from '@/components/statsCard';
import type { Reward } from '@/services/rewardsService';
import { useShallow } from 'zustand/react/shallow';
import Header from '@/components/header';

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

  const qualifiedRewardsCount: number = useMemo(() => {
    if (!user?.rewards_points_balance || user.rewards_points_balance == 0) return 0;
    return rewards.filter(
      (r: Reward) => r.available && r.points_cost <= user?.rewards_points_balance
    ).length;
  }, [rewards, user?.rewards_points_balance]);

  useEffect(() => {
    fetchRewards();
  }, [fetchRewards]);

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
      <Header heading="Here's an overview of your rewards and activity." />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatsCard
          icon={Star}
          iconBgColor="bg-purple-100"
          iconTextColor="text-purple-600"
          title="Current Balance"
          value={user?.rewards_points_balance.toLocaleString() || 0}
          subtitle="points earned this week"
          subtitleHighlight="+150"
          testId="stats-current-balance"
        />

        <StatsCard
          icon={Clock}
          iconBgColor="bg-orange-100"
          iconTextColor="text-orange-600"
          title="Available rewards"
          value={`${qualifiedRewardsCount} Rewards`}
          subtitle={`${qualifiedRewardsCount == rewards.length ? 'All rewards are available to you' : `${rewards.length - qualifiedRewardsCount} reward(s) unavailable to you`}`}
          testId="stats-available-rewards"
        />

        <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 p-6 text-white shadow-lg shadow-purple-500/20">
          <h3 className="mb-2 text-xl font-bold">Invite Friends</h3>
          <p className="mb-4 text-sm text-white/80">Earn 500 points for every friend who joins.</p>
          <button className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20">
            Invite Friends
          </button>
        </div>
      </div>

      {/* Featured Rewards */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured Rewards</h2>
          <Link
            href="/rewards"
            className="flex items-center gap-1 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {rewards.slice(-3).map((reward) => (
            <RewardCard key={reward.id} reward={reward} />
          ))}
        </div>
      </section>
    </div>
  );
}
