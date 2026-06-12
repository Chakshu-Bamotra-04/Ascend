import { Check, Play } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import { DIFFICULTY_COLORS } from '../../constants';

export default function QuestCard({ quest, onComplete, busy }) {
  const diffClass = DIFFICULTY_COLORS[quest.difficulty] || '';
  return (
    <div className="glass p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-medium truncate">{quest.title}</h3>
          {quest.description && <p className="text-sm text-white/60 mt-1 line-clamp-2">{quest.description}</p>}
        </div>
        <span className={`chip ${diffClass}`}>{quest.difficulty}</span>
      </div>
      <div className="flex items-center justify-between">
        <Badge className="text-primary">+{quest.xpReward} XP</Badge>
        {quest.completed ? (
          <span className="chip text-emerald-300 bg-emerald-500/10 border-emerald-500/30"><Check className="h-3 w-3" /> Completed</span>
        ) : (
          <button onClick={() => onComplete(quest)} disabled={busy} className="btn-primary text-xs px-3 py-1.5">
            <Play className="h-3 w-3" /> Complete
          </button>
        )}
      </div>
    </div>
  );
}
