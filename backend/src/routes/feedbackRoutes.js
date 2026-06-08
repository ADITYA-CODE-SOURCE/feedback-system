const express = require('express');
const {
  createFeedback,
  getFeedbacks,
  deleteFeedback,
} = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getFeedbacks).post(protect, createFeedback);
router.delete('/:id', protect, deleteFeedback);

module.exports = router;
