const Achievement = require('../models/Achievement');
const asyncHandler = require('../utils/asyncHandler');

exports.list = asyncHandler(async (_req, res) => {
  res.json(await Achievement.find().sort({ createdAt: -1 }));
});
