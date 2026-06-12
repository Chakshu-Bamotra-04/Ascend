import { LogOut, Shield, Flame } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { xpProgress, xpForLevel } from '../../utils/xp';
import ProgressBar from '../ui/ProgressBar.jsx';
import { useNavigate } from 'react-router-dom';

export default function Topbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const onLogout = () => { logout(); nav('/login'); };

  if (!user) return null;
  return (
    <header className="border-b border-border bg-surface/40 backdrop-blur-xl">
      <div className="px-6 md:px-10 h-16 flex items-center justify-between gap-6">
        <div className="hidden md:flex items-center gap-6 flex-1 max-w-xl">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs text-white/60 mb-1">
              <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-primary" /> Lv {user.level} · {user.rank}</span>
              <span>{user.xp}/{xpForLevel(user.level)} XP</span>
            </div>
            <ProgressBar value={xpProgress(user)} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="chip"><Flame className="h-3.5 w-3.5 text-amber-400" /> {user.streak}d streak</span>
          <div className="h-8 w-8 rounded-full bg-grad-primary grid place-items-center text-xs font-semibold">
            {user.username?.[0]?.toUpperCase()}
          </div>
          <button onClick={onLogout} className="btn-ghost px-2.5 py-2" title="Sign out"><LogOut className="h-4 w-4" /></button>
        </div>
      </div>
    </header>
  );
}
