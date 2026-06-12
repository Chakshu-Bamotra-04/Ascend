import { Link } from 'react-router-dom';
import { Swords } from 'lucide-react';
import { APP_NAME } from '../../constants';

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-bg text-white">
      <div className="hidden lg:flex relative overflow-hidden border-r border-border">
        <div className="absolute inset-0 bg-grad-radial" />
        <div className="relative p-12 flex flex-col justify-between">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="h-9 w-9 rounded-lg bg-grad-primary grid place-items-center shadow-glow"><Swords className="h-5 w-5" /></div>
            <span className="heading text-xl">{APP_NAME}</span>
          </Link>
          <div>
            <h2 className="heading text-4xl leading-tight">Awaken your<br />strongest self.</h2>
            <p className="mt-4 text-white/60 max-w-md">Track workouts. Complete quests. Earn XP. Climb the ranks — from E to SSS.</p>
          </div>
          <div className="text-xs text-white/40">© {new Date().getFullYear()} {APP_NAME}</div>
        </div>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <Link to="/" className="flex lg:hidden items-center gap-2 justify-center mb-8">
            <div className="h-9 w-9 rounded-lg bg-grad-primary grid place-items-center"><Swords className="h-5 w-5" /></div>
            <span className="heading text-xl">{APP_NAME}</span>
          </Link>
          <h1 className="heading text-2xl">{title}</h1>
          {subtitle && <p className="text-sm text-white/60 mt-1.5">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-white/60">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
