const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    duration: { type: Number, required: true },
    calories: { type: Number, default: 0 },
    category: { type: String, enum: ['strength', 'cardio', 'mobility', 'custom'], default: 'strength' },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);
