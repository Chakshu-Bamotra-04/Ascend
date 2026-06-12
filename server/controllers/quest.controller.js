const Quest = require('../models/Quest');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { awardXp } = require('../services/xp.service');

exports.list = asyncHandler(async (req, res) => {
  const filter = { $or: [{ owner: null }, { owner: req.user.id }] };
  if (req.query.type) filter.type = req.query.type;
  const quests = await Quest.find(filter).sort({ createdAt: -1 });
  const user = await User.findById(req.user.id).select('completedQuests');
  const completed = new Set(user.completedQuests.map(String));
  res.json(quests.map((q) => ({ ...q.toObject(), completed: completed.has(String(q._id)) })));
});

exports.create = asyncHandler(async (req, res) => {
  const { title, description, xpReward, difficulty, type } = req.body;
  if (!title || !xpReward) throw new ApiError(400, 'title and xpReward required');
  const quest = await Quest.create({ title, description, xpReward, difficulty, type, owner: req.user.id });
  res.status(201).json(quest);
});

exports.complete = asyncHandler(async (req, res) => {
  const quest = await Quest.findById(req.params.id);
  if (!quest) throw new ApiError(404, 'Quest not found');
  const user = await User.findById(req.user.id);
  if (user.completedQuests.some((q) => String(q) === String(quest._id))) {
    throw new ApiError(409, 'Quest already completed');
  }
  awardXp(user, quest.xpReward);
  user.completedQuests.push(quest._id);
  user.streak += 1;
  user.lastActiveAt = new Date();
  await user.save();
  res.json({ user, quest });
});
