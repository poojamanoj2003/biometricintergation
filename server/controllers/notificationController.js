// controllers/notificationController.js
const Reminder = require('../models/reminderSchema');
// const User = require('../models/userSchema'); // optional: to fetch email/name
const nodemailer = require('nodemailer');
const webpush = require('web-push');

// Load env
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true', // true for 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// web-push config (optional)
if (process.env.VAPID_PUBLIC && process.env.VAPID_PRIVATE) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
    process.env.VAPID_PUBLIC,
    process.env.VAPID_PRIVATE
  );
}

function currentHHMM(date = new Date()) {
  const d = date;
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getWeekdayShort(date = new Date()) {
  return date.toLocaleDateString('en-US', { weekday: 'short' }); // Mon, Tue...
}

// Send functions
async function sendEmail(to, subject, text) {
  if (!transporter) throw new Error('No email transporter configured');
  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to,
    subject,
    text,
  });
}

async function sendPush(subscription, payload) {
  // subscription must be saved earlier in DB per user — not implemented here
  return webpush.sendNotification(subscription, JSON.stringify(payload));
}

async function deliverNotification(reminder, userInfo = {}) {
  const payloadText =
    reminder.message || `Reminder: ${reminder.title || reminder.type}`;
  // choose channel
  if (reminder.channel === 'email') {
    const to = userInfo.email || process.env.TEST_EMAIL;
    if (!to) {
      console.log(
        '[notify] no email configured for user, skipping',
        reminder._id
      );
      return;
    }
    await sendEmail(
      to,
      `Reminder: ${reminder.title || reminder.type}`,
      payloadText
    );
    console.log('[notify] email sent to', to);
  } else if (reminder.channel === 'push') {
    // userInfo.subscription needed
    if (!userInfo.subscription) {
      console.log('[notify] no push subscription for user', reminder._id);
      return;
    }
    await sendPush(userInfo.subscription, {
      title: reminder.title || reminder.type,
      body: payloadText,
    });
    console.log('[notify] push sent');
  } else {
    // console fallback
    console.log(`[notify] (${reminder.type}) -> ${payloadText}`);
  }
}

// Controller functions
exports.createReminder = async (req, res) => {
  try {
    const { userId, type, title, message, time, days, channel } = req.body;
    if (!userId || !type || !time)
      return res
        .status(400)
        .json({ message: 'userId, type and time required' });

    const reminder = new Reminder({
      userId,
      type,
      title,
      message,
      time,
      days: days || ['daily'],
      channel,
    });
    await reminder.save();
    res.json({ message: 'Reminder created', data: reminder });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: 'Error creating reminder', error: err.message });
  }
};

exports.getReminders = async (req, res) => {
  try {
    const { userId } = req.query;
    const q = userId ? { userId } : {};
    const reminders = await Reminder.find(q).sort({ createdAt: -1 });
    res.json({ data: reminders });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Error fetching reminders', error: err.message });
  }
};

exports.deleteReminder = async (req, res) => {
  try {
    const { id } = req.params;
    await Reminder.findByIdAndDelete(id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Error deleting reminder', error: err.message });
  }
};

// Called by cron every minute
exports.sendDueNotifications = async () => {
  try {
    const nowHHMM = currentHHMM();
    const weekday = getWeekdayShort();

    // match reminders enabled with matching time and day
    const reminders = await Reminder.find({
      enabled: true,
      time: nowHHMM,
    }).lean();
    for (const r of reminders) {
      // check day match
      const days = r.days || ['daily'];
      if (days.includes('daily') || days.includes(weekday)) {
        // fetch user info (email/push subscription) if needed
        let userInfo = {};
        if (r.channel === 'email' && r.userId) {
          const u = await User.findById(r.userId).lean();
          if (u) userInfo.email = u.email;
        }
        // deliver
        await deliverNotification(r, userInfo);
      }
    }
  } catch (err) {
    console.error('Error in sendDueNotifications:', err);
  }
};

// Weekly summary endpoint & cron job
// Weekly summary: compile last 7 days data (you must store user activity separately — here we compute simple message)
exports.sendWeeklySummaries = async () => {
  try {
    // For demo: fetch all users and send a templated summary email (replace with real activity)
    const users = await User.find().lean();
    for (const u of users) {
      const summaryText = `Hi ${
        u.name || 'User'
      },\nHere's your weekly summary:\n- Keep it up! (This is a demo summary, integrate real metrics later.)`;
      if (u.email) {
        await sendEmail(u.email, 'Weekly Health Summary', summaryText);
        console.log('Weekly summary sent to', u.email);
      } else {
        console.log('No email for user', u._id);
      }
    }
  } catch (err) {
    console.error('Error in sendWeeklySummaries:', err);
  }
};

// Test endpoint: immediate send (for testing from frontend)
exports.sendTestNotification = async (req, res) => {
  try {
    const { reminderId } = req.body;
    const r = await Reminder.findById(reminderId).lean();
    if (!r) return res.status(404).json({ message: 'Not found' });
    // get user email
    const u = await User.findById(r.userId).lean();
    await deliverNotification(r, { email: u?.email });
    res.json({ message: 'Sent test notification' });
  } catch (err) {
    res.status(500).json({ message: 'Error sending test', error: err.message });
  }
};
