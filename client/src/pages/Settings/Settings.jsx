import { useEffect, useState } from 'react';
import { Moon, Sun, Bell, Lock, LifeBuoy } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';

const THEME_KEY = 'ascend.theme';

export default function Settings() {
  const [theme, setTheme] = useState('dark');
  const [notif, setNotif] = useState(true);
  const [privacy, setPrivacy] = useState('public');

  useEffect(() => {
    const t = localStorage.getItem(THEME_KEY) || 'dark';
    setTheme(t);
    document.documentElement.classList.toggle('dark', t === 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return (
    <div>
      <PageHeader title="Settings" description="Manage your account, theme and preferences." />
      <div className="space-y-4 max-w-2xl">
        <section className="glass p-5">
          <h3 className="heading text-lg flex items-center gap-2"><Lock className="h-4 w-4 text-primary" /> Account</h3>
          <p className="text-sm text-white/60 mt-2">Update your email or password from the Profile page.</p>
        </section>

        <section className="glass p-5">
          <h3 className="heading text-lg flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Notifications</h3>
          <label className="flex items-center justify-between mt-3 text-sm">
            <span>Daily quest reminders</span>
            <input type="checkbox" checked={notif} onChange={(e) => setNotif(e.target.checked)} className="h-4 w-4 accent-violet-500" />
          </label>
        </section>

        <section className="glass p-5">
          <h3 className="heading text-lg">Privacy</h3>
          <div className="flex gap-2 mt-3">
            {['public', 'friends', 'private'].map((p) => (
              <button key={p} onClick={() => setPrivacy(p)}
                className={`px-3 py-1.5 rounded-lg text-xs capitalize ${privacy === p ? 'bg-grad-primary text-white' : 'glass'}`}>{p}</button>
            ))}
          </div>
        </section>

        <section className="glass p-5">
          <h3 className="heading text-lg">Theme</h3>
          <button onClick={toggleTheme} className="btn-outline mt-3">
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          </button>
        </section>

        <section className="glass p-5">
          <h3 className="heading text-lg flex items-center gap-2"><LifeBuoy className="h-4 w-4 text-primary" /> Support</h3>
          <p className="text-sm text-white/60 mt-2">Need help? Reach us at <a className="text-primary hover:underline" href="mailto:support@ascend.app">support@ascend.app</a></p>
        </section>
      </div>
    </div>
  );
}
