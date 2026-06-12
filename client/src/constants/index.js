export const APP_NAME = 'Ascend';
export const RANKS = ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
export const DIFFICULTY_COLORS = {
  Easy: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
  Medium: 'text-amber-300 bg-amber-500/10 border-amber-500/30',
  Hard: 'text-rose-300 bg-rose-500/10 border-rose-500/30',
  Legendary: 'text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-500/30',
};
export const NAV_ITEMS = [
  { to: '/app/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { to: '/app/quests', label: 'Quests', icon: 'Swords' },
  { to: '/app/workouts', label: 'Workouts', icon: 'Dumbbell' },
  { to: '/app/progress', label: 'Progress', icon: 'LineChart' },
  { to: '/app/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { to: '/app/profile', label: 'Profile', icon: 'User' },
  { to: '/app/settings', label: 'Settings', icon: 'Settings' },
];
