const express = require('express');
const { updateStreak } = require('../controllers/streakController');
const router = express.Router();

router.post('/update', updateStreak);

module.exports = router;
