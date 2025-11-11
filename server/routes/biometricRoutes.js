const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  addBiometric,
  getHistory,
} = require('../controllers/biometricCotroller.js');

const router = express.Router();

// Add new biometric entry
router.post('/add', authMiddleware, addBiometric);

// Get history
router.get('/history', authMiddleware, getHistory);

module.exports = router;
