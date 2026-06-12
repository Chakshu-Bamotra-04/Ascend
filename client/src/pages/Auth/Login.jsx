import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';
import AuthShell from './AuthShell.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back, hunter.');
      nav(loc.state?.from?.pathname || '/app/dashboard', { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Sign-in failed');
    } finally { setLoading(false); }
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Continue your ascent."
      footer={<>No account? <Link to="/signup" className="text-primary hover:underline">Create one</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-white/60">Email</label>
          <input className="input mt-1.5" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs text-white/60">Password</label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot?</Link>
          </div>
          <input className="input mt-1.5" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button disabled={loading} className="btn-primary w-full py-2.5">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </AuthShell>
  );
}
