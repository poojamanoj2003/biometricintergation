const express = require('express');
const {
  registerUser,
  loginUser,
  changePassword,
  getUserProfile,
  updateUserProfile,
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/change-password', authMiddleware, changePassword);

router.get('/user/:id', authMiddleware, getUserProfile);
router.put('/user/:id', authMiddleware, updateUserProfile);

module.exports = router;
