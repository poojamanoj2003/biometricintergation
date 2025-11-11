// models/reminderSchema.js
const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // or store email if no auth
  type: {
    type: String,
    enum: ['workout', 'hydration', 'sleep'],
    required: true,
  },
  title: { type: String }, // short title
  message: { type: String },
  time: { type: String, required: true }, // "HH:MM" (24h)
  days: [{ type: String }], // ["Mon","Tue",...,"Sun"] or ["daily"]
  channel: {
    type: String,
    enum: ['email', 'push', 'console'],
    default: 'console',
  },
  enabled: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Reminder', reminderSchema);
