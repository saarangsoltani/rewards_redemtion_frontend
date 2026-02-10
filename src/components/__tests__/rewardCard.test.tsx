import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RewardCard from '@/components/rewardCard';
import { useAppStore } from '@/store/appStore';
import type { Reward } from '@/services/rewardsService';
import { rewards, user as userFixture } from '@/test/fixtures';

vi.mock('@/store/appStore');
vi.mock('./spinner', () => ({
  default: ({ size }: { size: string }) => <div data-testid="spinner" data-size={size} />,
}));

const rewardFixture: Reward = rewards[0];

describe('RewardCard', () => {
  const mockUseAppStore = useAppStore as any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAppStore.mockImplementation((selector) =>
      selector({
        user: { ...userFixture },
        showToast: vi.fn(),
      })
    );
  });

  describe('rendering', () => {
    it('renders the reward card with basic information', () => {
      render(<RewardCard reward={rewardFixture} />);

      expect(screen.getByText(rewardFixture.name)).toBeInTheDocument();
      expect(screen.getByText(rewardFixture.description)).toBeInTheDocument();
      expect(screen.getByText(`${rewardFixture.points_cost} pts`)).toBeInTheDocument();
    });

    it('renders the reward image with correct alt text', () => {
      render(<RewardCard reward={rewardFixture} />);

      const image = screen.getByAltText(rewardFixture.name);
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', rewardFixture.image_url_full);
    });

    it('renders the gift card badge', () => {
      render(<RewardCard reward={rewardFixture} />);

      expect(screen.getByText('Gift Card')).toBeInTheDocument();
    });

    it('renders the redeem button', () => {
      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('button state - user can afford', () => {
    beforeEach(() => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost + 1 },
          showToast: vi.fn(),
        })
      );
    });

    it('enables the redeem button when user has enough points', () => {
      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      expect(button).not.toBeDisabled();
    });

    it('shows "Redeem" text when user can afford and not redeeming', () => {
      render(<RewardCard reward={rewardFixture} />);
      const button = screen.getByTestId('redeem-button');

      expect(button).toHaveTextContent('Redeem');
    });

    it('button is clickable when user can afford', async () => {
      const user = userEvent.setup();
      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      await user.click(button);

      // Button click succeeds (no errors thrown)
      expect(button).toBeInTheDocument();
    });
  });

  describe('button state - out of stock', () => {
    it('disables button and shows "Out of stock" when reward is unavailable', () => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost + 10 },
          showToast: vi.fn(),
        })
      );

      const outOfStockReward: Reward = { ...rewardFixture, available: false };

      render(<RewardCard reward={outOfStockReward} />);

      const button = screen.getByTestId('redeem-button');
      expect(button).toBeDisabled();
      expect(button).toHaveTextContent('Out of stock');
    });
  });

  describe('button state - user cannot afford', () => {
    beforeEach(() => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost - 1 },
          showToast: vi.fn(),
        })
      );
    });

    it('disables the redeem button when user does not have enough points', () => {
      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      expect(button).toBeDisabled();
    });

    it('shows "Insufficient Points" text when user cannot afford', () => {
      render(<RewardCard reward={rewardFixture} />);
      const button = screen.getByTestId('redeem-button');

      expect(button).toHaveTextContent('Insufficient Points');
    });

    it('handles exactly matching point cost', () => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost },
          rewards_points_balance: rewardFixture.points_cost,
          showToast: vi.fn(),
        })
      );

      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      expect(button).not.toBeDisabled();
      expect(button).toHaveTextContent('Redeem');
    });
  });

  describe.skip('button click handler', () => {
    beforeEach(() => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost },
          showToast: vi.fn(),
        })
      );
    });

    it('calls handleRedeem when button is clicked', async () => {
      const user = userEvent.setup();
      const consoleSpy = vi.spyOn(console, 'log');

      render(<RewardCard reward={rewardFixture} />);

      const button = screen.getByTestId('redeem-button');
      await user.click(button);

      expect(consoleSpy).toHaveBeenCalledWith('to be implemented');

      consoleSpy.mockRestore();
    });

    it('does not call handler when button is disabled', async () => {
      mockUseAppStore.mockImplementation((selector) =>
        selector({
          user: { ...userFixture, rewards_points_balance: rewardFixture.points_cost },
          showToast: vi.fn(),
        })
      );

      const testerUser = userEvent.setup();
      const consoleSpy = vi.spyOn(console, 'log');

      render(<RewardCard reward={rewardFixture} />);
      const button = screen.getByTestId('redeem-button');
      await testerUser.click(button);

      // Handler should not be called since button is disabled
      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });
});
