const { xpForLevel } = require('../config/constants');

exports.awardXp = (user, amount) => {
  user.xp += amount;
  while (user.xp >= xpForLevel(user.level)) {
    user.xp -= xpForLevel(user.level);
    user.level += 1;
  }
  return user;
};
