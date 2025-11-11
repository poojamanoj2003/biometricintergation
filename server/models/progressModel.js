const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  steps: { type: Number, required: true },
  calories: { type: Number, required: true },
  sleep: { type: Number, required: true },
  heartRate: { type: Number, required: true },
});

module.exports = mongoose.model('Progress', progressSchema);
