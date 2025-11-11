const express = require('express');
const {
  addProgress,
  getProgress,
} = require('../controllers/progressController.js');

const router = express.Router();

// POST - progress data add ചെയ്യാൻ
router.post('/add', addProgress);

// GET - userId പ്രകാരം progress data കിട്ടാൻ
router.get('/:userId', getProgress);

module.exports = router;
