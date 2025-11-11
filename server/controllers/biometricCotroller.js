const Biometric = require('../models/Biometric');
const Profile = require('../models/profile');

// Add Biometric Data
exports.addBiometric = async (req, res) => {
  try {
    const { heartRate, sleepHours, steps, calories, bmi } = req.body;

    // userId from token (authMiddleware)
    const userId = req.user._id;

    const newData = await Biometric.create({
      userId,
      heartRate,
      sleepHours,
      steps,
      calories,
      bmi,
    });

    const history = await Biometric.find({ userId });
    const avgSleep =
      history.reduce((a, b) => a + (b.sleepHours || 0), 0) / history.length;
    const avgSteps =
      history.reduce((a, b) => a + (b.steps || 0), 0) / history.length;

    // Update user profile with latest info
    await Profile.findOneAndUpdate(
      { user: userId },
      {
        latestBMI: bmi,
        averageSleep: avgSleep,
        averageSteps: avgSteps,
      },
      { new: true }
    );

    res
      .status(201)
      .json({ message: 'Biometric data added successfully!', data: newData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Biometric history for user
exports.getHistory = async (req, res) => {
  try {
    const userId = req.user._id; // from token
    const history = await Biometric.find({ userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
