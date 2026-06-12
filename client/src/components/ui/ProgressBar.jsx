export default function ProgressBar({ value = 0, label }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div>
      {label && <div className="flex justify-between text-xs text-white/60 mb-1.5"><span>{label}</span><span>{v}%</span></div>}
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div className="h-full bg-grad-primary transition-all" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
