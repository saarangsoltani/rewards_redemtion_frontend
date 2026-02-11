import { Switch, Route, useLocation } from 'wouter';
import Home from '@/pages/home';
import HistoryPage from '@/pages/redemptionHistory';
import RewardsPage from '@/pages/rewards';
import Login from '@/pages/login';
import Layout from '@/components/layout';
import './App.css';
import { useAppStore } from './store/appStore';
import { useEffect } from 'react';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAppStore((s) => s.user);
  const [location, navigate] = useLocation();

  useEffect(() => {
    if (!user && location !== '/login') {
      navigate('/login');
    }
  }, [user, location, navigate]);

  if (!user && location !== '/login') return null; // avoid flicker
  return <>{children}</>;
}

function App() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <AuthGuard>
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/rewards" component={RewardsPage} />
            <Route path="/history" component={HistoryPage} />
          </Switch>
        </Layout>
      </AuthGuard>
    </Switch>
  );
}

export default App;
