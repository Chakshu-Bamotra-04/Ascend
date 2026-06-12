const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    badge: { type: String, default: '🏆' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Achievement', achievementSchema);
