import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';
import FloatingInput from '../components/FloatingInput';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Enter your credentials to access your private collection."
      footerText="Don't have an account?"
      footerLink="/register"
      footerLinkLabel="Create Account"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        <FloatingInput
          id="email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <FloatingInput
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="text-xs tracking-wide text-red-600/80 animate-fade-in pt-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 py-4 bg-charcoal text-white text-xs font-medium
                     tracking-[0.25em] uppercase border border-charcoal
                     transition-all duration-500 ease-out
                     hover:bg-white hover:text-charcoal
                     active:scale-[0.98]
                     disabled:opacity-40 disabled:cursor-not-allowed
                     disabled:hover:bg-charcoal disabled:hover:text-white"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
