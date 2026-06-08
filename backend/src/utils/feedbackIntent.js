const positiveKeywords = ['good', 'great', 'excellent', 'awesome', 'nice'];
const negativeKeywords = ['bad', 'poor', 'issue', 'problem', 'terrible'];

const includesAny = (message, keywords) =>
  keywords.some((keyword) => message.includes(keyword));

const getFeedbackIntent = (message = '') => {
  const normalizedMessage = message.toLowerCase();

  if (includesAny(normalizedMessage, positiveKeywords)) {
    return 'positive';
  }

  if (includesAny(normalizedMessage, negativeKeywords)) {
    return 'negative';
  }

  return 'neutral';
};

module.exports = { getFeedbackIntent, positiveKeywords, negativeKeywords };
