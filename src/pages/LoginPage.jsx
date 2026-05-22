import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input, Btn } from '../components/ui/index.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/browse';

  const [form, setForm]       = useState({ identifier: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { identifier, password } = form;
    // Detect whether the user typed an email or username and send ONLY the matching field.
    // Backend: $or:[{email},{username}] — sending both causes issues when value doesn't match email format.
    const isEmail = identifier.includes('@');
    const payload = isEmail
      ? { email: identifier, password }
      : { username: identifier, password };

    try {
      await login(payload);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-forest-800 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 75%, #669f66 0%, transparent 60%), radial-gradient(circle at 75% 25%, #d1b36a 0%, transparent 60%)' }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d351d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
              </svg>
            </div>
            <span className="font-display font-bold text-2xl text-cream-100">SwapIt</span>
          </div>
          <h2 className="font-display font-black text-5xl text-cream-100 leading-tight mb-6">
            Trade what<br />you have,<br /><em className="text-amber-400">get what you need.</em>
          </h2>
          <p className="text-forest-300 text-lg leading-relaxed max-w-sm">
            Join thousands of people exchanging items they love. No money required — just community.
          </p>
        </div>
        <div className="relative z-10 flex gap-8">
          {['Books', 'Electronics', 'Clothes', 'More'].map(cat => (
            <div key={cat} className="flex flex-col gap-1">
              <div className="w-10 h-10 bg-forest-700 rounded-xl flex items-center justify-center text-xl">
                {cat === 'Books' ? '📚' : cat === 'Electronics' ? '💻' : cat === 'Clothes' ? '👕' : '🎁'}
              </div>
              <span className="text-forest-400 text-xs">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-cream-50">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-forest-900">SwapIt</span>
          </div>

          <h1 className="font-display font-black text-3xl text-forest-900 mb-1">Welcome back</h1>
          <p className="text-forest-400 text-sm mb-8">Sign in to continue swapping</p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username or Email"
              name="identifier"
              value={form.identifier}
              onChange={handleChange}
              placeholder="johndoe  or  you@email.com"
              required
              autoFocus
              autoComplete="username"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              required
              autoComplete="current-password"
            />
            <Btn type="submit" loading={loading} className="w-full py-3 text-base mt-2">
              Sign In
            </Btn>
          </form>

          <p className="text-center text-sm text-forest-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-forest-700 font-semibold hover:text-forest-900 transition-colors">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
