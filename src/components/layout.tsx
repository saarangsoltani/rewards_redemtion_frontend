import { LogOut as LogoutIcon } from 'lucide-react';
import { useLocation } from 'wouter';
import { useAppStore } from '@/store/appStore';
import Nav from '@/components/nav';
import Toast from '@/components/toast';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();
  const user = useAppStore((state) => state.user);
  const clearSession = useAppStore((state) => state.clearSession);

  const logoutHandler = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="fixed z-10 flex hidden h-full w-64 flex-col border-r border-gray-200 bg-white md:flex">
        <div className="p-8 pb-4">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-lg font-bold text-white">
              T
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">THANX Rewards</span>
          </div>

          <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-center">
            <p className="mb-1 text-sm font-medium text-gray-600">Your Balance</p>
            <p className="text-3xl font-bold text-blue-600" data-testid="text-balance-sidebar">
              {user?.rewards_points_balance.toLocaleString()}
            </p>
            <p className="mt-1 text-xs font-medium text-blue-600/70">Points</p>
          </div>
        </div>
        <Nav />
        <div className="mt-auto border-t border-gray-200 p-4">
          <button
            onClick={logoutHandler}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <LogoutIcon className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 p-8 md:ml-64">{children}</main>
      <Toast />
    </div>
  );
}
