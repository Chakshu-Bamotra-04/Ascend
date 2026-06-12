export const xpForLevel = (level) => 100 + (level - 1) * 50;
export const xpProgress = (user) => {
  if (!user) return 0;
  const need = xpForLevel(user.level);
  return Math.min(100, Math.round((user.xp / need) * 100));
};
