import { Sparkles } from 'lucide-react';
export default function EmptyState({ title = 'Nothing here yet', description, icon: Icon = Sparkles, action }) {
  return (
    <div className="glass p-10 text-center">
      <div className="mx-auto h-12 w-12 rounded-xl bg-grad-primary grid place-items-center mb-4">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="heading text-lg">{title}</h3>
      {description && <p className="text-sm text-white/60 mt-1.5 max-w-sm mx-auto">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
