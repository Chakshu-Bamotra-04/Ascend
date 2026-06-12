const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

exports.me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) throw new ApiError(404, 'User not found');
  res.json(user);
});

exports.updateMe = asyncHandler(async (req, res) => {
  const allowed = ['username', 'avatar', 'height', 'weight', 'fitnessGoal'];
  const patch = {};
  for (const k of allowed) if (k in req.body) patch[k] = req.body[k];
  const user = await User.findByIdAndUpdate(req.user.id, patch, { new: true, runValidators: true });
  res.json(user);
});
