import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import useAsync from '../../hooks/useAsync.js';
import { getLeaderboard } from '../../services/leaderboard.service';

const TABS = [{ key: 'global', label: 'Global' }, { key: 'friends', label: 'Friends' }];

export default function Leaderboard() {
  const [tab, setTab] = useState('global');
  const lb = useAsync(getLeaderboard, []);

  return (
    <div>
      <PageHeader title="Leaderboard" description="See where you stand among hunters worldwide." />
      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm transition ${tab === t.key ? 'bg-grad-primary text-white shadow-glow' : 'glass hover:border-primary/40'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {lb.loading ? <Loader /> :
        tab === 'friends' ? <EmptyState title="No friends yet" description="Invite hunters to compete with you." />
        : lb.data?.length ? (
          <div className="glass overflow-hidden">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-white/50 border-b border-white/10">
                <tr><th className="px-5 py-3">#</th><th className="px-5 py-3">Hunter</th><th className="px-5 py-3">Level</th><th className="px-5 py-3 text-right">XP</th></tr>
              </thead>
              <tbody>
                {lb.data.map((u) => (
                  <tr key={u.rank} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="px-5 py-3 font-medium">{u.rank}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-grad-primary grid place-items-center text-xs font-semibold">{u.username[0]?.toUpperCase()}</div>
                        {u.username}
                      </div>
                    </td>
                    <td className="px-5 py-3">Lv {u.level}</td>
                    <td className="px-5 py-3 text-right">{u.xp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState title="No rankings yet" />}
    </div>
  );
}
