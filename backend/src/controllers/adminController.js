const User = require('../models/User');
const Feedback = require('../models/Feedback');

const getDashboardStats = async (_req, res) => {
  const [totalUsers, totalFeedbacks, positiveFeedbacks, negativeFeedbacks, neutralFeedbacks] =
    await Promise.all([
      User.countDocuments(),
      Feedback.countDocuments(),
      Feedback.countDocuments({ intent: 'positive' }),
      Feedback.countDocuments({ intent: 'negative' }),
      Feedback.countDocuments({ intent: 'neutral' }),
    ]);

  return res.json({
    totalUsers,
    totalFeedbacks,
    positiveFeedbacks,
    negativeFeedbacks,
    neutralFeedbacks,
  });
};

module.exports = { getDashboardStats };
