const mongoose = require('mongoose');

const dashboardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  goal: {
    type: String,
    required: true,
  },
  workoutPlan: [
    {
      day: { type: String },
      type: { type: String },
      exercises: [{ type: String }],
    },
  ],
  mealPlan: [{ type: String }],
  mindfulnessTips: [{ type: String }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Recommendation', dashboardSchema);
