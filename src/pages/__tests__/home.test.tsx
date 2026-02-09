import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from '@/pages/home';
import { rewards as rewardsFixture, user as userFixture } from '@/test/fixtures';
import { useAppStore } from '@/store/appStore';

vi.mock('@/store/appStore', () => ({
  useAppStore: vi.fn(),
}));

vi.mock('@/components/spinner', () => ({
  default: (props: { size: string; centered?: boolean }) => (
    <div data-testid="spinner" data-size={props.size} />
  ),
}));

vi.mock('@/components/rewardCard', () => ({
  default: (props: { reward: { name: string } }) => (
    <div data-testid="reward-card">{props.reward.name}</div>
  ),
}));

vi.mock('@/components/statsCard', () => ({
  default: (props: { title: string; value: string | number }) => (
    <div data-testid="stats-card">
      {props.title}: {props.value}
    </div>
  ),
}));

vi.mock('wouter', () => ({
  Link: ({ href, className, children }: any) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe('Home page', () => {
  const mockUseAppStore = vi.mocked(useAppStore);

  const createMockStore = (overrides = {}) => ({
    rewards: [],
    user: userFixture,
    isLoading: false,
    error: null,
    fetchRewards: vi.fn(),
    ...overrides,
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('calls fetchRewards on mount', () => {
    const fetchRewards = vi.fn();
    mockUseAppStore.mockReturnValue(createMockStore({ fetchRewards }));
    render(<Home />);
    expect(fetchRewards).toHaveBeenCalledTimes(1);
  });

  it('shows loading spinner when fetching rewards', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ isLoading: true }));
    render(<Home />);
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  it('shows error state', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ error: 'error fetching rewards' }));
    render(<Home />);
    expect(screen.getByText('Error: error fetching rewards')).toBeInTheDocument();
  });

  it('renders stats summaries', () => {
    const rewards = [
      { ...rewardsFixture[0], id: 1, points_cost: 25, name: 'Reward 1' },
      { ...rewardsFixture[0], id: 2, points_cost: 75, name: 'Reward 2' },
      { ...rewardsFixture[0], id: 3, points_cost: 200, name: 'Reward 3' },
    ];
    mockUseAppStore.mockReturnValue(
      createMockStore({
        rewards,
        user: { ...userFixture, rewards_points_balance: 100 },
      })
    );

    render(<Home />);

    expect(screen.getByText('Current Balance: 100')).toBeInTheDocument();
    expect(screen.getByText('Rewards you qualify to redeem: 2 Rewards')).toBeInTheDocument();
  });

  it('renders featured rewards', () => {
    const rewards = [
      { ...rewardsFixture[0], id: 1, name: 'Reward 1' },
      { ...rewardsFixture[0], id: 2, name: 'Reward 2' },
      { ...rewardsFixture[0], id: 3, name: 'Reward 3' },
      { ...rewardsFixture[0], id: 4, name: 'Reward 4' },
    ];
    mockUseAppStore.mockReturnValue(createMockStore({ rewards }));

    render(<Home />);

    expect(screen.queryByText('Reward 1')).not.toBeInTheDocument();
    expect(screen.getByText('Reward 2')).toBeInTheDocument();
    expect(screen.getByText('Reward 3')).toBeInTheDocument();
    expect(screen.getByText('Reward 4')).toBeInTheDocument();
  });
});
