exports.RANKS = ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
exports.xpForLevel = (level) => 100 + (level - 1) * 50;
exports.rankForLevel = (level) => {
  const r = exports.RANKS;
  return r[Math.min(r.length - 1, Math.floor((level - 1) / 5))];
};
