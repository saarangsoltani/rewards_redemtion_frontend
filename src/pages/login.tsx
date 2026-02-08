import { useState } from 'react';
import { useLocation } from 'wouter';
import { authService, type AuthResponse } from '../services/authService';
import { Spinner } from '../components/spinner';
import { useAppStore } from '../store/appStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  const setUser = useAppStore((state) => state.setUser);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError('');
    try {
      setIsLoading(true);
      const response: AuthResponse = await authService.login({ email, password });
      if (response.token) {
        localStorage.setItem('thanxrewards_token', response.token);
        setUser(response.user);
      }
      navigate('/');
    } catch (err) {
      setError('Login failed. Check your credentials.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-xl">
              T
            </div>
            <span className="font-bold text-2xl tracking-tight text-gray-900">THANX Rewards</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Welcome back</h2>
          <p className="text-gray-600 text-center mb-6">Sign in to your account</p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600 text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            {isLoading ? (
              <Spinner size="lg" centered={true} />
            ) : (
              <button
                type="submit"
                className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Sign In
              </button>
            )}
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Demo credentials: user1@thanx.com / pass1234
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
