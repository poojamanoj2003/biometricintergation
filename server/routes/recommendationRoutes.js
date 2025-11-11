const express = require('express');
const router = express.Router();
const {
  getRecommendations,
} = require('../controllers/recommendationController');

// GET AI-based Recommendations
router.get('/', getRecommendations);

module.exports = router;
