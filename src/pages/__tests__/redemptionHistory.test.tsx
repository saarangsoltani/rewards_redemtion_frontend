import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import RedemptionHistory from '@/pages/redemptionHistory';
import { useAppStore } from '@/store/appStore';
import { redemptions as redemptionsFixture } from '@/test/fixtures';

vi.mock('@/store/appStore', () => ({
  useAppStore: vi.fn(),
}));

vi.mock('@/components/spinner', () => ({
  default: (props: { size: string; centered?: boolean }) => (
    <div data-testid="spinner" data-size={props.size} />
  ),
}));

vi.mock('@/components/header', () => ({
  default: (props: { heading: string }) => <div data-testid="header">{props.heading}</div>,
}));

describe('RedemptionHistory page', () => {
  const mockUseAppStore = vi.mocked(useAppStore);

  const createMockStore = (overrides = {}) => ({
    error: null,
    isLoading: false,
    fetchRedemptionHistory: vi.fn(),
    redemptions: [],
    ...overrides,
  });

  const redemptions = redemptionsFixture;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('calls fetchRedemptionHistory on mount', () => {
    const fetchRedemptionHistory = vi.fn();
    mockUseAppStore.mockReturnValue(createMockStore({ fetchRedemptionHistory }));

    render(<RedemptionHistory />);

    expect(fetchRedemptionHistory).toHaveBeenCalledTimes(1);
  });

  it('shows loading spinner when fetching history', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ isLoading: true }));

    render(<RedemptionHistory />);

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  it('shows error state', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ error: 'error fetching history' }));

    render(<RedemptionHistory />);

    expect(screen.getByText('Error: error fetching history')).toBeInTheDocument();
  });

  it('renders summary cards and totals', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ redemptions }));

    render(<RedemptionHistory />);

    const totalRedeemed = screen.getByTestId('total-rewards-redeemed');
    const totalPointsSpent = screen.getByTestId('total-points-spent');
    const mostRecentRedemption = screen.getByTestId('most-recent-redemption');

    expect(totalRedeemed).toHaveTextContent('Total Redeemed:');
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(totalPointsSpent).toHaveTextContent('250 pts');
    expect(mostRecentRedemption).toHaveTextContent('2 hours ago');
  });

  it('renders empty state when there are no redemptions', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ redemptions: [] }));

    render(<RedemptionHistory />);

    expect(screen.getByText('No rewards redeemed yet.')).toBeInTheDocument();
  });

  it('renders redemption rows', () => {
    mockUseAppStore.mockReturnValue(createMockStore({ redemptions }));

    render(<RedemptionHistory />);

    expect(screen.getByText('Reward 1')).toBeInTheDocument();
    expect(screen.getByText('Reward 2')).toBeInTheDocument();
    expect(screen.getByText('50 pts')).toBeInTheDocument();
    expect(screen.getByText('200 pts')).toBeInTheDocument();
  });
});
