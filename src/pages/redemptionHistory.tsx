import { useAppStore } from '@/store/appStore';
import { Gift, CreditCard, CalendarClock } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import Spinner from '@/components/spinner';
import { useEffect, useMemo } from 'react';
import type { Redemption } from '@/services/redemptionService';
import Header from '@/components/header';

export default function RedemptionHistory() {
  const { error, isLoading, fetchRedemptionHistory, redemptions } = useAppStore(
    useShallow((state) => ({
      error: state.error,
      isLoading: state.isLoading,
      fetchRedemptionHistory: state.fetchRedemptionHistory,
      redemptions: state.redemptions,
    }))
  );

  const totalPointsSpent = useMemo(() => {
    return redemptions.reduce((sum, redemption) => sum + redemption.reward.points_cost, 0);
  }, [redemptions]);

  const mostRecentRedemption = useMemo(() => {
    const latest = redemptions.reduce<Redemption | undefined>((latest, redemption) => {
      if (!latest) return redemption;
      return new Date(redemption.created_at) > new Date(latest.created_at) ? redemption : latest;
    }, undefined);
    return latest?.redeemed_at || 'never';
  }, [redemptions]);

  useEffect(() => {
    fetchRedemptionHistory();
  }, [fetchRedemptionHistory]);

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
      <Header
        heading=" Here, you can see all the rewards you’ve claimed so far, keep track of the total points
          you’ve spent, and quickly check your most recent redemptions. Stay on top of your rewards
          and make the most of every point you earn"
      />

      <section>
        <div className="overflow-x-auto">
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="flex-1 rounded-lg bg-white p-4 shadow">
              <p
                className="inline-flex items-center text-sm text-gray-700"
                data-testid="total-rewards-redeemed"
              >
                <Gift className="mr-2 size-7 text-orange-300" />
                Total Redeemed:
              </p>
              <p className="text-2xl font-bold text-purple-600">{redemptions.length}</p>
            </div>
            <div className="flex-1 rounded-lg bg-white p-4 shadow">
              <p className="inline-flex items-center text-sm text-gray-700">
                <CreditCard className="mr-2 size-7 text-indigo-500" />
                Total Points Spent:
              </p>
              <p className="text-2xl font-bold text-indigo-600" data-testid="total-points-spent">
                {totalPointsSpent.toLocaleString()} pts
              </p>
            </div>
            <div className="flex-1 rounded-lg bg-white p-4 shadow">
              <p className="inline-flex items-center text-sm text-gray-700">
                <CalendarClock className="mr-2 size-7 text-green-500" />
                Last Redeemed:
              </p>
              <p
                className="text-2xl font-bold text-green-600"
                data-testid="most-recent-redemption"
              >
                {mostRecentRedemption}
              </p>
            </div>
          </div>
          <table className="min-w-full border-collapse shadow-md">
            <thead>
              <tr className="rounded-t-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                <th className="rounded-tl-lg px-4 py-3 text-left tracking-wider uppercase">
                  Reward
                </th>
                <th className="px-4 py-3 text-left tracking-wider uppercase">Name</th>
                <th className="px-4 py-3 text-left tracking-wider uppercase">Points Spent</th>
                <th className="rounded-tr-lg px-4 py-3 text-left tracking-wider uppercase">
                  Redeemed
                </th>
              </tr>
            </thead>
            <tbody>
              {redemptions.length == 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-gray-400 italic">
                    No rewards redeemed yet.
                  </td>
                </tr>
              ) : (
                redemptions.map((redemption, i) => (
                  <tr
                    key={redemption.id}
                    className={`${
                      i % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                    } cursor-pointer transition-colors duration-300 hover:bg-purple-50`}
                  >
                    <td className="border-t border-gray-200 px-4 py-3">
                      <img
                        src={`http://localhost:3000/${redemption.reward.image_url}`}
                        alt="Reward"
                        className="h-20 w-20 rounded-full object-contain"
                      />
                    </td>

                    <td className="border-t border-gray-200 px-4 py-3 font-bold">
                      {redemption.reward.name}
                    </td>

                    <td className="border-t border-gray-200 px-4 py-3">
                      {redemption.reward.points_cost} pts
                    </td>

                    <td className="border-t border-gray-200 px-4 py-3">{redemption.redeemed_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
