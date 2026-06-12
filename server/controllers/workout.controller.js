const Workout = require('../models/Workout');
const asyncHandler = require('../utils/asyncHandler');

exports.list = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  res.json(await Workout.find(filter).sort({ createdAt: -1 }));
});
