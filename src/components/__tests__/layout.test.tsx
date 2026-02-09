import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Layout from '@/components/layout';
import { useAppStore } from '@/store/appStore';

const mockNavigate = vi.fn();
vi.mock('wouter', () => ({
  useLocation: () => ['/', mockNavigate],
  Link: ({ to, children, className }: any) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

vi.mock('@/store/appStore', () => ({
  useAppStore: vi.fn(),
}));

describe('Layout', () => {
  const mockClearSession = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    // Default mock store state
    (useAppStore as any).mockImplementation((selector?: any) => {
      const state = {
        user: {
          email: 'test1@thanx.com',
          rewards_points_balance: 1500,
        },
        clearSession: mockClearSession,
        toastMessages: [],
      };
      return selector ? selector(state) : state;
    });
  });

  it('renders the layout with sidebar and children', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('THANX Rewards')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('displays user rewards balance', () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    const balance = screen.getByTestId('text-balance-sidebar');
    expect(balance).toHaveTextContent('1,500');
  });

  it('renders all navigation items', () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Browse Rewards')).toBeInTheDocument();
    expect(screen.getByText('Redemption History')).toBeInTheDocument();
  });

  it('renders sign out button', () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    expect(screen.getByText('Sign Out')).toBeInTheDocument();
  });

  it('calls clearSession and navigates to login on sign out', async () => {
    const user = userEvent.setup();

    render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    const signOutButton = screen.getByText('Sign Out');
    await user.click(signOutButton);

    expect(mockClearSession).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('formats balance with commas for large numbers', () => {
    (useAppStore as any).mockImplementation((selector?: any) => {
      const state = {
        user: {
          email: 'test2@thanx.com',
          rewards_points_balance: 123456,
        },
        clearSession: mockClearSession,
        toastMessages: [],
      };

      return selector ? selector(state) : state;
    });

    render(
      <Layout>
        <div>Content</div>
      </Layout>
    );

    const balance = screen.getByTestId('text-balance-sidebar');
    expect(balance).toHaveTextContent('123,456');
  });

  it('renders children content in main area', () => {
    render(
      <Layout>
        <div data-testid="child-content">Custom Page Content</div>
      </Layout>
    );

    const childContent = screen.getByTestId('child-content');
    expect(childContent).toBeInTheDocument();
    expect(childContent).toHaveTextContent('Custom Page Content');
  });
});
