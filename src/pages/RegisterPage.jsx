import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input, Btn } from '../components/ui/index.jsx';

const INITIAL_FORM = {
  username: '',
  email: '',
  password: '',
  fullname: '',
  phoneNo: '',
};

const INITIAL_LOC = {
  country: '',
  state: '',
  city: '',
  localArea: '',
};

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm]       = useState(INITIAL_FORM);
  const [loc, setLoc]         = useState(INITIAL_LOC);
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep]       = useState(1);

  const setF = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));
  const setL = (field) => (e) => setLoc(l => ({ ...l, [field]: e.target.value }));

  const validateStep1 = () => {
    const { username, email, password, fullname, phoneNo } = form;
    if (!username || !email || !password || !fullname || !phoneNo) {
      setError('All fields are required.');
      return false;
    }
    if (username.length < 3 || username.length > 20) {
      setError('Username must be 3–20 characters.');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Build the payload. Only include location if at least one field is filled.
    const hasLocation = Object.values(loc).some(v => v.trim() !== '');
    const payload = {
      ...form,
      username: form.username.toLowerCase().trim(),
    };

    if (hasLocation) {
      payload.location = {
        type: 'Point',
        coordinates: [],        // empty — no GPS in form
        address: {
          country:   loc.country.trim(),
          state:     loc.state.trim(),
          city:      loc.city.trim(),
          localArea: loc.localArea.trim(),
        },
      };
    }

    try {
      await register(payload);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(msg);
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 p-4">
      <div className="w-full max-w-md animate-fade-up">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
          </div>
          <span className="font-display font-bold text-xl text-forest-900">SwapIt</span>
        </div>

        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2].map(s => (
            <div key={s} className={`flex-1 h-1.5 rounded-full transition-colors duration-300 ${s <= step ? 'bg-forest-600' : 'bg-cream-300'}`} />
          ))}
        </div>

        <h1 className="font-display font-black text-3xl text-forest-900 mb-1">
          {step === 1 ? 'Create your account' : 'Your location'}
        </h1>
        <p className="text-forest-400 text-sm mb-8">
          {step === 1 ? 'Step 1 of 2 — Account details' : 'Step 2 of 2 — Optional, helps with local swaps'}
        </p>

        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {error}
          </div>
        )}

        {step === 1 ? (
          <form
            onSubmit={(e) => { e.preventDefault(); if (validateStep1()) setStep(2); }}
            className="space-y-4"
          >
            <Input
              label="Full Name"
              value={form.fullname}
              onChange={setF('fullname')}
              placeholder="Jane Smith"
              required
              autoFocus
            />
            <Input
              label="Username"
              value={form.username}
              onChange={(e) => setForm(f => ({ ...f, username: e.target.value.toLowerCase().replace(/\s/g, '') }))}
              placeholder="janesmith  (3–20 characters)"
              minLength={3}
              maxLength={20}
              required
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={setF('email')}
              placeholder="jane@example.com"
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              value={form.phoneNo}
              onChange={setF('phoneNo')}
              placeholder="+91 98765 43210"
              required
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={setF('password')}
              placeholder="Choose a strong password"
              required
              autoComplete="new-password"
            />
            <Btn type="submit" className="w-full py-3 text-base mt-2">
              Continue →
            </Btn>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Country"    value={loc.country}   onChange={setL('country')}   placeholder="India" />
            <Input label="State"      value={loc.state}     onChange={setL('state')}     placeholder="Maharashtra" />
            <Input label="City"       value={loc.city}      onChange={setL('city')}      placeholder="Mumbai" />
            <Input label="Local Area" value={loc.localArea} onChange={setL('localArea')} placeholder="Andheri West" />

            <p className="text-xs text-forest-300 text-center">All fields optional — skip to create account</p>

            <div className="flex gap-3 pt-1">
              <Btn type="button" variant="ghost" className="flex-1 py-3" onClick={() => setStep(1)}>
                ← Back
              </Btn>
              <Btn type="submit" loading={loading} className="flex-1 py-3 text-base">
                Create Account
              </Btn>
            </div>
          </form>
        )}

        <p className="text-center text-sm text-forest-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-forest-700 font-semibold hover:text-forest-900">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
