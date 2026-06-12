import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { forgotPassword } from '../../services/auth.service';
import AuthShell from './AuthShell.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await forgotPassword(email); setSent(true); toast.success('If the email exists, a reset link is on its way.'); }
    catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll email you a secure link."
      footer={<><Link to="/login" className="text-primary hover:underline">Back to sign in</Link></>}
    >
      {sent ? (
        <p className="text-sm text-white/70">Check your inbox for instructions.</p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-white/60">Email</label>
            <input className="input mt-1.5" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button disabled={loading} className="btn-primary w-full py-2.5">{loading ? 'Sending...' : 'Send reset link'}</button>
        </form>
      )}
    </AuthShell>
  );
}
