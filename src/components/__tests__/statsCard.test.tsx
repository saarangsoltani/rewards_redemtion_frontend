import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatsCard from '@/components/statsCard';
import React from 'react';

const MockIcon = React.forwardRef<SVGSVGElement, { className?: string }>((props, ref) => (
  <svg ref={ref} data-testid="mock-icon" className={props.className} />
));

describe('StatsCard', () => {
  it('renders title, value, and icon', () => {
    render(<StatsCard icon={MockIcon} title="Points" value="120" />);

    expect(screen.getByText('Points')).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
    expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
  });

  it('renders subtitle and highlight when provided', () => {
    render(
      <StatsCard
        icon={MockIcon}
        title="Rewards"
        value={3000}
        subtitle="available"
        subtitleHighlight="3"
      />
    );

    expect(screen.getByText('3000')).toBeInTheDocument();
    expect(screen.getByText('available')).toBeInTheDocument();
  });

  it('applies custom icon colors when provided', () => {
    render(
      <StatsCard
        icon={MockIcon}
        title="Visits"
        value="1,234"
        iconBgColor="bg-red-100"
        iconTextColor="text-red-600"
      />
    );

    const icon = screen.getByTestId('mock-icon');
    const wrapper = icon.parentElement;

    expect(wrapper).toHaveClass('bg-red-100');
    expect(wrapper).toHaveClass('text-red-600');
  });
});
