const mongoose = require('mongoose');

const userStreakSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  streakCount: {
    type: Number,
    default: 0,
  },
  lastWorkoutDate: {
    type: Date,
  },
  badges: [
    {
      name: String,
      achievedOn: Date,
    },
  ],
});

module.exports = mongoose.model('UserStreak', userStreakSchema);
