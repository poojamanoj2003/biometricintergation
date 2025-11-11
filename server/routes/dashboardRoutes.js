// server/routes/dashboardRoutes.js
const express = require('express');
const {
  addDashboardData,
  getDashboardData,
} = require('../controllers/dashboardController.js');

const router = express.Router();

// Add dashboard data
router.post('/add', addDashboardData);

// Get dashboard data by userId
router.get('/:userId', getDashboardData);

module.exports = router;
