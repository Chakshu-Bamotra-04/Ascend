import { useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader.jsx';
import QuestCard from '../../components/cards/QuestCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import useAsync from '../../hooks/useAsync.js';
import { listQuests, completeQuest, createQuest } from '../../services/quest.service';
import { useAuth } from '../../context/AuthContext.jsx';

const TABS = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'main', label: 'Main' },
];

export default function Quests() {
  const { refresh } = useAuth();
  const [tab, setTab] = useState('daily');
  const [busy, setBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', xpReward: 30, difficulty: 'Easy', type: 'daily' });
  const q = useAsync(() => listQuests(tab), [tab]);

  const onComplete = async (quest) => {
    try { setBusy(true); await completeQuest(quest._id); toast.success(`+${quest.xpReward} XP`); await Promise.all([q.reload(), refresh()]); }
    catch (e) { toast.error(e?.response?.data?.message || 'Failed'); }
    finally { setBusy(false); }
  };

  const onCreate = async (e) => {
    e.preventDefault();
    try { await createQuest({ ...form, type: tab }); toast.success('Quest created'); setShowForm(false); setForm({ ...form, title: '', description: '' }); await q.reload(); }
    catch (err) { toast.error(err?.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <PageHeader
        title="Quests"
        description="Complete missions to earn XP and climb the ranks."
        action={<button onClick={() => setShowForm((s) => !s)} className="btn-primary"><Plus className="h-4 w-4" /> New quest</button>}
      />

      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm transition ${tab === t.key ? 'bg-grad-primary text-white shadow-glow' : 'glass hover:border-primary/40'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={onCreate} className="glass p-5 mb-6 grid sm:grid-cols-2 gap-4">
          <input className="input sm:col-span-2" placeholder="Quest title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input sm:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="input" type="number" min={1} placeholder="XP reward" value={form.xpReward} onChange={(e) => setForm({ ...form, xpReward: Number(e.target.value) })} />
          <select className="input" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
            {['Easy', 'Medium', 'Hard', 'Legendary'].map((d) => <option key={d}>{d}</option>)}
          </select>
          <button className="btn-primary sm:col-span-2">Create quest</button>
        </form>
      )}

      {q.loading ? <Loader /> :
        q.data?.length ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {q.data.map((quest) => <QuestCard key={quest._id} quest={quest} onComplete={onComplete} busy={busy} />)}
          </div>
        ) : <EmptyState title="No quests here" description="Create your first quest to start earning XP." />}
    </div>
  );
}
