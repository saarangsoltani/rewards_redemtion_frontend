import { Switch, Route } from 'wouter';
import Home from './pages/home';
import History from './pages/redemption_history';
import Login from './pages/login';
import { Layout } from './components/layout';
import './App.css';

function App() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/">
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/rewards" component={History} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

export default App;
