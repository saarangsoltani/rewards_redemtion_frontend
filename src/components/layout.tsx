import { LayoutDashboard, Gift, History, LogOut } from 'lucide-react';
import { useLocation, Link } from 'wouter';
import { useAppStore } from '../store/appStore';

export function Layout({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();
  const user = useAppStore((state) => state.user);
  const clearSession = useAppStore((state) => state.clearSession);

  const navItems = [
    { href: '/', label: 'Home', icon: LayoutDashboard },
    { href: '/rewards', label: 'Browse Rewards', icon: Gift },
    { href: '/history', label: 'Redemption History', icon: History },
  ];

  const logoutHandler = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 bg-white fixed h-full z-10 flex flex-col hidden md:flex">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
              T
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">THANX Rewards</span>
          </div>

          <div className="mb-8 p-4 rounded-2xl bg-blue-50 border border-blue-100 text-center">
            <p className="text-sm text-gray-600 mb-1 font-medium">Your Balance</p>
            <p className="text-3xl font-bold text-blue-600" data-testid="text-balance-sidebar">
              {user?.rewards_points_balance.toLocaleString()}
            </p>
            <p className="text-xs text-blue-600/70 font-medium mt-1">Points available</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            return (
              <Link
                key={item.href}
                to={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium group text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              >
                <item.icon className="w-5 h-5 transition-colors text-gray-700" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 mt-auto">
          <button
            onClick={logoutHandler}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
