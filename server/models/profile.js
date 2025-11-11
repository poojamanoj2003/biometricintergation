const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  height: Number,
  weight: Number,
  age: Number,
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  goals: {
    weightGoal: Number,
    stepsGoal: Number,
    sleepGoal: Number,
    dietPreference: String,
  },
});

module.exports = mongoose.model('Profile', profileSchema);
