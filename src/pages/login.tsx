import { useState } from 'react';
import { useLocation } from 'wouter';
import { authService, type AuthResponse } from '@/services/authService';
import Spinner from '@/components/spinner';
import { useAppStore } from '@/store/appStore';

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
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
          <div className="mb-8 flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-xl font-bold text-white">
              T
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">THANX Rewards</span>
          </div>

          <h2 className="mb-2 text-center text-2xl font-bold text-gray-900">Welcome back</h2>
          <p className="mb-6 text-center text-gray-600">Sign in to your account</p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="text-center text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            {isLoading ? (
              <Spinner size="lg" centered={true} />
            ) : (
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-500 py-3 font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Sign In
              </button>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Demo credentials: user1@thanx.com / pass1234
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
