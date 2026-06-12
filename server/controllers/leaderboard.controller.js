const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

exports.global = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ level: -1, xp: -1 }).limit(50)
    .select('username avatar level xp');
  res.json(users.map((u, i) => ({
    rank: i + 1, username: u.username, avatar: u.avatar, level: u.level, xp: u.xp,
  })));
});
