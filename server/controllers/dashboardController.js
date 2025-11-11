// server/controllers/dashboardController.js
const Dashboard = require('../models/dashboardSchema');

// ➤ Add Data
exports.addDashboardData = async (req, res) => {
  try {
    const { userId, heartRate, sleep, steps, calories, bmi } = req.body;

    const newData = new Dashboard({
      userId,
      heartRate,
      sleep,
      steps,
      calories,
      bmi,
    });

    await newData.save();
    res.status(201).json({ message: 'Dashboard data added', data: newData });
  } catch (error) {
    res.status(500).json({ message: 'Error adding data', error });
  }
};

// ➤ Get all data for a user
exports.getDashboardData = async (req, res) => {
  try {
    const { userId } = req.params;
    const data = await Dashboard.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching data', error });
  }
};
