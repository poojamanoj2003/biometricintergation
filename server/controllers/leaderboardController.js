const UserStreak = require('../models/userStreakSchema');
// const User = require('../models/userSchema'); // Assuming you have User model

exports.getLeaderboard = async (req, res) => {
  try {
    // Fetch top 10 users by streakCount
    const topUsers = await UserStreak.find()
      .sort({ streakCount: -1 })
      .limit(10)
      .populate('userId', 'name'); // Populate user's name from User collection

    res.json({
      message: 'Leaderboard fetched successfully',
      data: topUsers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error });
  }
};
