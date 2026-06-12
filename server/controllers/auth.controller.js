const { z } = require('zod');
const User = require('../models/User');
const { signToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const registerSchema = z.object({
  username: z.string().trim().min(3).max(24),
  email: z.string().trim().email(),
  password: z.string().min(6).max(72),
});
const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const toPublic = (u) => ({
  id: u._id, username: u.username, email: u.email, avatar: u.avatar,
  level: u.level, xp: u.xp, rank: u.rank, streak: u.streak,
  height: u.height, weight: u.weight, fitnessGoal: u.fitnessGoal,
});

exports.register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const exists = await User.findOne({ $or: [{ email: data.email }, { username: data.username }] });
  if (exists) throw new ApiError(409, 'User with that email or username already exists');
  const user = await User.create(data);
  const token = signToken({ id: user._id });
  res.status(201).json({ token, user: toPublic(user) });
});

exports.login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await User.findOne({ email: data.email }).select('+password');
  if (!user) throw new ApiError(401, 'Invalid credentials');
  const ok = await user.comparePassword(data.password);
  if (!ok) throw new ApiError(401, 'Invalid credentials');
  const token = signToken({ id: user._id });
  res.json({ token, user: toPublic(user) });
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  // Real impl would email a reset link. Stub returns 200 to avoid user enumeration.
  res.json({ message: 'If an account exists, a reset link has been sent.' });
});
