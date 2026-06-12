const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { rankForLevel } = require('../config/constants');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 24 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    avatar: { type: String, default: '' },
    level: { type: Number, default: 1 },
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastActiveAt: { type: Date, default: Date.now },
    height: { type: Number, default: 0 },
    weight: { type: Number, default: 0 },
    fitnessGoal: { type: String, default: '' },
    achievements: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Achievement' }],
    completedQuests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Quest' }],
  },
  { timestamps: true }
);

userSchema.virtual('rank').get(function () { return rankForLevel(this.level); });
userSchema.set('toJSON', { virtuals: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (plain) { return bcrypt.compare(plain, this.password); };

module.exports = mongoose.model('User', userSchema);
