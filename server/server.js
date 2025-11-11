const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const mongoose = require('mongoose');
const cron = require('node-cron');

const authRoutes = require('./routes/authRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const progressRoutes = require('./routes/progressRoutes');
const biometricRoutes = require('./routes/biometricRoutes');
const profileRoutes = require('./routes/profileRoutes');
const streakRoutes = require('./routes/streakRoutes');
const leaderboardRoutes = require('./routes/leaderboardRoutes');
const notificationController = require('./controllers/notificationController');
const notificationRoutes = require('./routes/notificationRoutes');

// Run every minute to check due reminders
cron.schedule('* * * * *', () => {
  console.log('Cron: Checking due notifications every minute');
  notificationController.sendDueNotifications();
});

// Weekly summary: run Mondays at 08:00
cron.schedule('0 8 * * MON', () => {
  console.log('Cron: Sending weekly summaries');
  notificationController.sendWeeklySummaries();
});

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect('mongodb://127.0.0.1:27017/healthdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.error('MongoDB Error ❌', err));

app.get('/', (req, res) => {
  res.send('Server is running 🚀');
});
app.post('/api/notification/weeklySummary', async (req, res) => {
  try {
    await notificationController.sendWeeklySummaries();
    res.json({ message: 'Weekly summary sent' });
  } catch (err) {
    res.status(500).json({ message: 'Error', error: err.message });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/biometric', biometricRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/streak', streakRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/notification', notificationRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
