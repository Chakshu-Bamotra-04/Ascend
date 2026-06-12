require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Quest = require('../models/Quest');
const Workout = require('../models/Workout');
const Achievement = require('../models/Achievement');

const quests = [
  { title: '50 Push-ups', description: 'Complete 50 push-ups today.', xpReward: 30, difficulty: 'Easy', type: 'daily' },
  { title: '10-min Run', description: 'Run for 10 minutes.', xpReward: 40, difficulty: 'Easy', type: 'daily' },
  { title: 'Drink 3L Water', description: 'Hydrate properly.', xpReward: 15, difficulty: 'Easy', type: 'daily' },
  { title: '5x Workouts This Week', description: 'Complete 5 workout sessions.', xpReward: 200, difficulty: 'Medium', type: 'weekly' },
  { title: 'Run 20km This Week', description: 'Total weekly mileage 20km.', xpReward: 300, difficulty: 'Hard', type: 'weekly' },
  { title: 'Reach Rank C', description: 'Climb to the C rank.', xpReward: 1000, difficulty: 'Legendary', type: 'main' },
];

const workouts = [
  { name: 'Hunter Strength A', description: 'Compound lifts.', duration: 45, calories: 380, category: 'strength', difficulty: 'Medium' },
  { name: 'Shadow Sprint', description: '8 x 200m intervals.', duration: 25, calories: 320, category: 'cardio', difficulty: 'Hard' },
  { name: 'Steady Endurance Run', description: '5km easy pace.', duration: 30, calories: 280, category: 'cardio', difficulty: 'Easy' },
  { name: 'Mobility Flow', description: 'Full-body mobility.', duration: 20, calories: 120, category: 'mobility', difficulty: 'Easy' },
  { name: 'Push/Pull Split', description: 'Upper-body hypertrophy.', duration: 50, calories: 410, category: 'strength', difficulty: 'Medium' },
  { name: 'Core Awakening', description: 'Core circuit x 4.', duration: 15, calories: 140, category: 'mobility', difficulty: 'Easy' },
];

const achievements = [
  { title: 'First Step', description: 'Complete your first quest.', badge: '🥇' },
  { title: 'Rising Hunter', description: 'Reach level 5.', badge: '⚔️' },
  { title: 'Iron Will', description: '7-day streak.', badge: '🔥' },
  { title: 'Awakened', description: 'Reach rank C.', badge: '🌟' },
];

(async () => {
  await connectDB();
  await Promise.all([Quest.deleteMany({ owner: null }), Workout.deleteMany({}), Achievement.deleteMany({})]);
  await Quest.insertMany(quests);
  await Workout.insertMany(workouts);
  await Achievement.insertMany(achievements);
  console.log('[ascend] seed complete');
  await mongoose.disconnect();
})();
