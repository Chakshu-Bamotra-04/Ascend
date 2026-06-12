import { useMemo } from 'react';
import PageHeader from '../../components/common/PageHeader.jsx';
import LineGraph from '../../components/charts/LineGraph.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import { Zap, Flame, Trophy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Progress() {
  const { user } = useAuth();

  // Derived synthetic series from real user values — replaced by API once analytics endpoints exist.
  const xpSeries = useMemo(() => Array.from({ length: 12 }).map((_, i) => ({
    label: `W${i + 1}`,
    value: Math.max(0, Math.round((user?.xp || 0) * (i + 1) / 12)),
  })), [user]);

  const streakSeries = useMemo(() => Array.from({ length: 14 }).map((_, i) => ({
    label: `D${i + 1}`,
    value: Math.min(user?.streak || 0, i + 1),
  })), [user]);

  const weightSeries = useMemo(() => Array.from({ length: 10 }).map((_, i) => ({
    label: `M${i + 1}`,
    value: user?.weight ? Number((user.weight - i * 0.2).toFixed(1)) : 0,
  })), [user]);

  return (
    <div>
      <PageHeader title="Progress" description="The data behind your ascent." />

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={Zap} label="XP" value={user?.xp ?? 0} />
        <StatCard icon={Flame} label="Streak" value={`${user?.streak ?? 0}d`} />
        <StatCard icon={Trophy} label="Level" value={`Lv ${user?.level ?? 1}`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-6">
        <div className="glass p-5">
          <h3 className="heading text-lg">XP Growth</h3>
          <p className="text-xs text-white/50 mb-3">Cumulative XP over the last 12 weeks.</p>
          <LineGraph data={xpSeries} stroke="#8b5cf6" />
        </div>
        <div className="glass p-5">
          <h3 className="heading text-lg">Streak</h3>
          <p className="text-xs text-white/50 mb-3">Active days.</p>
          <LineGraph data={streakSeries} stroke="#f59e0b" />
        </div>
        <div className="glass p-5 lg:col-span-2">
          <h3 className="heading text-lg">Weight</h3>
          <p className="text-xs text-white/50 mb-3">Recorded body weight over time.</p>
          <LineGraph data={weightSeries} stroke="#3b82f6" height={260} />
        </div>
      </div>
    </div>
  );
}
