const express = require('express');
const {
  createOrUpdateProfile,
  getProfile,
} = require('../controllers/profileController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Create or update profile
router.post('/', authMiddleware, createOrUpdateProfile);

// Get profile
router.get('/', authMiddleware, getProfile);

module.exports = router;
