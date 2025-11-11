const Profile = require('../models/profile');

// @desc    Create or update profile
// @route   POST /api/profile
// @access  Private
exports.createOrUpdateProfile = async (req, res) => {
  try {
    const { height, weight, age, gender, goals } = req.body;

    // Convert input to numbers
    const profileData = {
      user: req.user.id,
      height: Number(height),
      weight: Number(weight),
      age: Number(age),
      gender,
      goals: {
        weightGoal: Number(goals.weightGoal),
        stepsGoal: Number(goals.stepsGoal),
        sleepGoal: Number(goals.sleepGoal),
        dietPreference: goals.dietPreference,
      },
    };

    // Check if profile exists
    let profile = await Profile.findOne({ user: req.user.id });
    if (profile) {
      // Update
      profile.height = profileData.height;
      profile.weight = profileData.weight;
      profile.age = profileData.age;
      profile.gender = profileData.gender;
      profile.goals = profileData.goals;
      await profile.save();
      return res.json({ message: 'Profile updated successfully', profile });
    }

    // Create new
    profile = new Profile(profileData);
    await profile.save();
    res.status(201).json({ message: 'Profile created successfully', profile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get user profile
// @route   GET /api/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
