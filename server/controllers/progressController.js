const Progress = require('../models/progressModel.js');

// പുതിയ progress data add ചെയ്യാൻ
exports.addProgress = async (req, res) => {
  try {
    const newProgress = new Progress(req.body);
    await newProgress.save();
    res
      .status(201)
      .json({ message: 'Progress added successfully', data: newProgress });
  } catch (error) {
    res.status(500).json({ message: 'Error adding progress', error });
  }
};

// userId പ്രകാരം progress data fetch ചെയ്യാൻ
exports.getProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    const progress = await Progress.find({ userId }).sort({ date: 1 });
    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching progress', error });
  }
};
