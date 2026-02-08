import { Switch, Route } from 'wouter';
import Home from './pages/home';
import HistoryPage from './pages/redemption_history';
import RewardsPage from './pages/browse_rewards';
import Login from './pages/login';
import { Layout } from './components/layout';
import './App.css';

function App() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/rewards" component={RewardsPage} />
          <Route path="/history" component={HistoryPage} />
        </Switch>
      </Layout>
    </Switch>
  );
}

export default App;
