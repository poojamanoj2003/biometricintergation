// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/notificationController');

router.post('/', controller.createReminder); // create
router.get('/', controller.getReminders); // list (optionally ?userId=...)
router.delete('/:id', controller.deleteReminder); // delete
router.post('/sendTest', controller.sendTestNotification); // send immediate test

module.exports = router;
