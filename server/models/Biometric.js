const mongoose = require('mongoose');

const biometricSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  heartRate: Number,
  sleepHours: Number,
  steps: Number,
  calories: Number,
  bmi: Number,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Biometric', biometricSchema);
