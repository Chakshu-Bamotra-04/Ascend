import { Link } from 'react-router-dom';
import { Shield, Flame, Zap, Trophy, Dumbbell, Swords, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import ProgressBar from '../../components/ui/ProgressBar.jsx';
import QuestCard from '../../components/cards/QuestCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import useAsync from '../../hooks/useAsync.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { listQuests, completeQuest } from '../../services/quest.service';
import { listAchievements } from '../../services/achievement.service';
import { xpProgress, xpForLevel } from '../../utils/xp';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function Dashboard() {
  const { user, refresh } = useAuth();
  const dailyQ = useAsync(() => listQuests('daily'), []);
  const weeklyQ = useAsync(() => listQuests('weekly'), []);
  const ach = useAsync(listAchievements, []);
  const [busy, setBusy] = useState(false);

  const onComplete = async (q) => {
    try {
      setBusy(true);
      await completeQuest(q._id);
      toast.success(`+${q.xpReward} XP earned`);
      await Promise.all([dailyQ.reload(), weeklyQ.reload(), refresh()]);
    } catch (e) { toast.error(e?.response?.data?.message || 'Failed'); }
    finally { setBusy(false); }
  };

  if (!user) return <Loader />;

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.username}`}
        description="Here's your battle report."
        action={<Link to="/app/quests" className="btn-primary">View quests <ArrowRight className="h-4 w-4" /></Link>}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Shield} label="Level" value={`Lv ${user.level}`} sub={`Rank ${user.rank}`} />
        <StatCard icon={Zap} label="Total XP" value={user.xp} sub={`${xpForLevel(user.level) - user.xp} to next`} />
        <StatCard icon={Flame} label="Streak" value={`${user.streak} days`} sub="Keep going" />
        <StatCard icon={Trophy} label="Achievements" value={ach.data?.length ?? 0} sub="Unlocked" />
      </div>

      <div className="glass p-6 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="heading text-lg">Level Progress</h3>
            <p className="text-xs text-white/50">{user.xp} / {xpForLevel(user.level)} XP</p>
          </div>
          <span className="chip">Rank {user.rank}</span>
        </div>
        <ProgressBar value={xpProgress(user)} />
      </div>

      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="heading text-xl flex items-center gap-2"><Swords className="h-5 w-5 text-primary" /> Daily Quests</h2>
          <Link to="/app/quests" className="text-sm text-primary hover:underline">View all</Link>
        </div>
        {dailyQ.loading ? <Loader /> :
          dailyQ.data?.length ? (
            <div className="grid md:grid-cols-2 gap-4">
              {dailyQ.data.slice(0, 4).map((q) => <QuestCard key={q._id} quest={q} onComplete={onComplete} busy={busy} />)}
            </div>
          ) : <EmptyState title="No daily quests yet" description="New quests will appear here every day." />}
      </section>

      <section className="mt-10">
        <h2 className="heading text-xl flex items-center gap-2 mb-4"><Dumbbell className="h-5 w-5 text-primary" /> Weekly Quests</h2>
        {weeklyQ.loading ? <Loader /> :
          weeklyQ.data?.length ? (
            <div className="grid md:grid-cols-2 gap-4">
              {weeklyQ.data.slice(0, 4).map((q) => <QuestCard key={q._id} quest={q} onComplete={onComplete} busy={busy} />)}
            </div>
          ) : <EmptyState title="No weekly quests" />}
      </section>

      <section className="mt-10">
        <h2 className="heading text-xl mb-4">Recent Achievements</h2>
        {ach.loading ? <Loader /> :
          ach.data?.length ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ach.data.slice(0, 4).map((a) => (
                <div key={a._id} className="glass p-5">
                  <div className="text-3xl">{a.badge}</div>
                  <h4 className="mt-3 font-medium">{a.title}</h4>
                  <p className="text-xs text-white/60 mt-1">{a.description}</p>
                </div>
              ))}
            </div>
          ) : <EmptyState title="No achievements yet" description="Complete quests to unlock badges." />}
      </section>
    </div>
  );
}
