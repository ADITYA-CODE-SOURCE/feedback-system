const Feedback = require('../models/Feedback');
const { sendFeedbackConfirmation } = require('../config/mailer');
const { getFeedbackIntent } = require('../utils/feedbackIntent');

const isValidEmail = (email = '') => /\S+@\S+\.\S+/.test(email);

const createFeedback = async (req, res) => {
  const { name, email, message } = req.body;
  let emailNotification = {
    enabled: false,
    sent: false,
    message: 'Email confirmation is disabled because SMTP is not configured.',
  };

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Please provide a valid email address' });
  }

  if (name.trim().length < 2) {
    return res.status(400).json({ message: 'Name must be at least 2 characters long' });
  }

  if (message.trim().length < 10) {
    return res.status(400).json({ message: 'Message must be at least 10 characters long' });
  }

  const feedback = await Feedback.create({
    userTo: req.user._id,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
    intent: getFeedbackIntent(message),
  });

  try {
    emailNotification = await sendFeedbackConfirmation(feedback);
  } catch (error) {
    console.error(`Feedback email failed: ${error.message}`);
    emailNotification = {
      enabled: true,
      sent: false,
      message: 'Feedback was saved, but the confirmation email could not be delivered.',
    };
  }

  const savedFeedback = await Feedback.findById(feedback._id).populate('userTo', 'name email role');
  return res.status(201).json({
    ...savedFeedback.toObject(),
    emailNotification,
  });
};

const getFeedbacks = async (_req, res) => {
  const feedbacks = await Feedback.find()
    .populate('userTo', 'name email role')
    .sort({ createdAt: -1 });

  return res.json(feedbacks);
};

const deleteFeedback = async (req, res) => {
  const feedback = await Feedback.findById(req.params.id);

  if (!feedback) {
    return res.status(404).json({ message: 'Feedback not found' });
  }

  const isOwner = feedback.userTo.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ message: 'You can only delete your own feedback' });
  }

  await feedback.deleteOne();
  return res.json({ message: 'Feedback deleted successfully' });
};

module.exports = { createFeedback, getFeedbacks, deleteFeedback };
