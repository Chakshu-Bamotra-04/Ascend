import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader.jsx';
import WorkoutCard from '../../components/cards/WorkoutCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import useAsync from '../../hooks/useAsync.js';
import { listWorkouts } from '../../services/workout.service';

const CATS = [
  { key: '', label: 'All' },
  { key: 'strength', label: 'Strength' },
  { key: 'cardio', label: 'Cardio' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'custom', label: 'Custom' },
];

export default function Workouts() {
  const [cat, setCat] = useState('');
  const w = useAsync(() => listWorkouts(cat || undefined), [cat]);

  return (
    <div>
      <PageHeader title="Workouts" description="Recommended sessions and custom plans." />
      <div className="flex flex-wrap gap-2 mb-6">
        {CATS.map((c) => (
          <button key={c.key} onClick={() => setCat(c.key)}
            className={`px-4 py-2 rounded-lg text-sm transition ${cat === c.key ? 'bg-grad-primary text-white shadow-glow' : 'glass hover:border-primary/40'}`}>
            {c.label}
          </button>
        ))}
      </div>
      {w.loading ? <Loader /> :
        w.data?.length ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {w.data.map((wk) => <WorkoutCard key={wk._id} workout={wk} />)}
          </div>
        ) : <EmptyState title="No workouts found" description="Try a different category." />}
    </div>
  );
}
