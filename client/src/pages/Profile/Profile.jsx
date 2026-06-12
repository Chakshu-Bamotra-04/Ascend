import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { updateMe } from '../../services/user.service';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ username: '', avatar: '', height: 0, weight: 0, fitnessGoal: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setForm({
      username: user.username || '', avatar: user.avatar || '',
      height: user.height || 0, weight: user.weight || 0, fitnessGoal: user.fitnessGoal || '',
    });
  }, [user]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try { const updated = await updateMe(form); setUser(updated); toast.success('Profile saved'); }
    catch (err) { toast.error(err?.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  if (!user) return null;
  return (
    <div>
      <PageHeader title="Profile" description="Your hunter identity." />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass p-6 lg:col-span-1">
          <div className="h-24 w-24 rounded-2xl bg-grad-primary grid place-items-center text-3xl font-semibold shadow-glow mx-auto">
            {user.username?.[0]?.toUpperCase()}
          </div>
          <h3 className="heading text-xl text-center mt-4">{user.username}</h3>
          <p className="text-center text-white/60 text-sm">{user.email}</p>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center">
            <div className="glass p-3"><div className="text-xs text-white/50">Level</div><div className="heading text-lg">{user.level}</div></div>
            <div className="glass p-3"><div className="text-xs text-white/50">Rank</div><div className="heading text-lg">{user.rank}</div></div>
            <div className="glass p-3"><div className="text-xs text-white/50">XP</div><div className="heading text-lg">{user.xp}</div></div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass p-6 lg:col-span-2 space-y-4">
          <h3 className="heading text-lg">Edit profile</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-white/60">Username</label>
              <input className="input mt-1.5" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-white/60">Avatar URL</label>
              <input className="input mt-1.5" value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-white/60">Height (cm)</label>
              <input type="number" className="input mt-1.5" value={form.height} onChange={(e) => setForm({ ...form, height: Number(e.target.value) })} />
            </div>
            <div>
              <label className="text-xs text-white/60">Weight (kg)</label>
              <input type="number" className="input mt-1.5" value={form.weight} onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-white/60">Fitness goal</label>
              <input className="input mt-1.5" placeholder="e.g. Lose 5kg, run a half marathon..." value={form.fitnessGoal} onChange={(e) => setForm({ ...form, fitnessGoal: e.target.value })} />
            </div>
          </div>
          <button disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save changes'}</button>
        </form>
      </div>
    </div>
  );
}
