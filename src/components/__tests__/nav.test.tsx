import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useLocation } from 'wouter';
import Nav from '@/components/nav';

vi.mock('wouter', () => ({
  Link: ({ to, className, children }: any) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
  useLocation: vi.fn(),
}));

describe('Nav', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all navigation items', () => {
    vi.mocked(useLocation).mockReturnValue(['/', vi.fn()]);

    render(<Nav />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Browse Rewards')).toBeInTheDocument();
    expect(screen.getByText('Redemption History')).toBeInTheDocument();
  });

  it('applies active styles to current route', () => {
    vi.mocked(useLocation).mockReturnValue(['/', vi.fn()]);

    render(<Nav />);
    const homeLink = screen.getByText('Home').closest('a');

    expect(homeLink?.className).toContain('bg-blue-50');
    expect(homeLink?.className).toContain('text-blue-600');
  });

  it('applies inactive styles to non-current routes', () => {
    vi.mocked(useLocation).mockReturnValue(['/', vi.fn()]);

    render(<Nav />);
    const rewardsLink = screen.getByText('Browse Rewards').closest('a');

    expect(rewardsLink?.className).toContain('text-gray-600');
    expect(rewardsLink?.className).toContain('hover:bg-gray-100');
    expect(rewardsLink?.className).not.toContain('bg-blue-50');
  });

  it('highlightsc the active nav item', () => {
    vi.mocked(useLocation).mockReturnValue(['/rewards', vi.fn()]);

    render(<Nav />);
    const rewardsLink = screen.getByText('Browse Rewards').closest('a');

    expect(rewardsLink?.className).toContain('bg-blue-50');
    expect(rewardsLink?.className).toContain('text-blue-600');
  });

  it('renders correct href attributes', () => {
    vi.mocked(useLocation).mockReturnValue(['/', vi.fn()]);

    render(<Nav />);

    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/');
    expect(screen.getByText('Browse Rewards').closest('a')).toHaveAttribute('href', '/rewards');
    expect(screen.getByText('Redemption History').closest('a')).toHaveAttribute('href', '/history');
  });

  it('applies base classes to all nav items', () => {
    vi.mocked(useLocation).mockReturnValue(['/', vi.fn()]);

    render(<Nav />);

    const links = screen.getAllByRole('link');

    links.forEach((link) => {
      expect(link.className).toContain('group');
      expect(link.className).toContain('flex');
      expect(link.className).toContain('items-center');
      expect(link.className).toContain('gap-3');
      expect(link.className).toContain('rounded-xl');
    });
  });
});
