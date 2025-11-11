const UserStreak = require('../models/userStreakSchema');

exports.updateStreak = async (req, res) => {
  try {
    const userId = req.body.userId;

    let streak = await UserStreak.findOne({ userId });

    const today = new Date();
    const todayDate = today.toDateString(); // eg: "Mon Nov 11 2025"

    if (!streak) {
      streak = new UserStreak({
        userId,
        streakCount: 1,
        lastWorkoutDate: today,
        badges: [],
      });
      await streak.save();
      return res.json({ message: 'Workout recorded ✅', data: streak });
    }

    const lastDate = new Date(streak.lastWorkoutDate);
    const diff = (today - lastDate) / (1000 * 60 * 60 * 24);

    if (diff < 1) {
      return res.json({
        message: 'Workout already logged today',
        data: streak,
      });
    } else if (diff >= 1 && diff < 2) {
      // consecutive day
      streak.streakCount += 1;
    } else {
      // missed a day → reset
      streak.streakCount = 1;
    }

    streak.lastWorkoutDate = today;

    // Check badge milestones
    const newBadges = [];
    if (streak.streakCount === 7) newBadges.push('🔥 7-Day Streak Hero');
    if (streak.streakCount === 30)
      newBadges.push('🏅 30-Day Consistency Champ');
    if (streak.streakCount === 100) newBadges.push('💪 100-Day Fitness Legend');

    newBadges.forEach(b => {
      if (!streak.badges.find(badge => badge.name === b)) {
        streak.badges.push({ name: b, achievedOn: new Date() });
      }
    });

    await streak.save();

    res.json({
      message: 'Workout streak updated successfully!',
      data: streak,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error });
  }
};
