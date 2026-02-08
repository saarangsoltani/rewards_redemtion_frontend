import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard as DashboardIcon,
  Gift as GiftIcon,
  History as HistoryIcon,
  type LucideIcon,
} from 'lucide-react';

export default function Nav() {
  const navItems = [
    { href: '/', label: 'Home', icon: DashboardIcon },
    { href: '/rewards', label: 'Browse Rewards', icon: GiftIcon },
    { href: '/history', label: 'Redemption History', icon: HistoryIcon },
  ];
  return (
    <nav className="flex-1 space-y-1 px-4">
      {navItems.map((ni) => (
        <NavItem key={ni.href} href={ni.href} label={ni.label} icon={ni.icon} />
      ))}
    </nav>
  );
}

type NavItemProps = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const NavItem = ({ href, label, icon: Icon }: NavItemProps) => {
  const [location] = useLocation();
  const isActive = location === href;
  let linkClassNames =
    'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors';

  linkClassNames += isActive
    ? ' bg-blue-50 text-blue-600'
    : ' text-gray-600 hover:bg-gray-100 hover:text-gray-900';

  return (
    <Link key={href} to={href} className={linkClassNames}>
      <Icon className="h-5 w-5 text-gray-700 transition-colors" />
      {label}
    </Link>
  );
};
