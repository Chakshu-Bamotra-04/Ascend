const mongoose = require('mongoose');

const questSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    xpReward: { type: Number, required: true, min: 1 },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard', 'Legendary'], default: 'Easy' },
    type: { type: String, enum: ['daily', 'weekly', 'main'], default: 'daily' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quest', questSchema);
