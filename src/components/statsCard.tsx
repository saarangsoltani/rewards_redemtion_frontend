import { type LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  iconBgColor?: string;
  iconTextColor?: string;
  title: string;
  value: string | number;
  subtitle?: string;
  subtitleHighlight?: string;
  testId: string;
}

export default function StatsCard({
  icon: Icon,
  iconBgColor = 'bg-purple-100',
  iconTextColor = 'text-purple-600',
  title,
  value,
  subtitle,
  subtitleHighlight,
  testId,
}: StatsCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-4">
        <div className={`rounded-xl p-3 ${iconBgColor} ${iconTextColor}`}>
          <Icon className="size-6" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold" data-testid={testId}>
            {value}
          </h3>
        </div>
      </div>
      {subtitle && (
        <div className="text-sm text-gray-600">
          {subtitleHighlight && (
            <span className="font-medium text-green-600">{subtitleHighlight}</span>
          )}{' '}
          {subtitle}
        </div>
      )}
    </div>
  );
}
