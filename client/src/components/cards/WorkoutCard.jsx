import { Clock, Flame } from 'lucide-react';
import { DIFFICULTY_COLORS } from '../../constants';

export default function WorkoutCard({ workout }) {
  return (
    <div className="glass p-5 hover:border-primary/40 transition">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium">{workout.name}</h3>
        <span className={`chip ${DIFFICULTY_COLORS[workout.difficulty] || ''}`}>{workout.difficulty}</span>
      </div>
      {workout.description && <p className="text-sm text-white/60 mt-2 line-clamp-2">{workout.description}</p>}
      <div className="flex items-center gap-4 mt-4 text-xs text-white/60">
        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {workout.duration} min</span>
        <span className="inline-flex items-center gap-1.5"><Flame className="h-3.5 w-3.5" /> {workout.calories} kcal</span>
        <span className="chip capitalize">{workout.category}</span>
      </div>
    </div>
  );
}
