export default function Loader({ fullscreen = false, label = 'Loading...' }) {
  const base = (
    <div className="flex items-center gap-3 text-white/60">
      <div className="h-5 w-5 rounded-full border-2 border-white/20 border-t-primary animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  );
  if (!fullscreen) return base;
  return <div className="min-h-screen grid place-items-center bg-bg">{base}</div>;
}
