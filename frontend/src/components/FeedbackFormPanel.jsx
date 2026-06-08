import { useState } from 'react';
import Alert from './Alert.jsx';
import Button from './Button.jsx';
import Input from './Input.jsx';
import api from '../services/api.js';
import { formatDate, getApiError } from '../utils/format.js';

function FeedbackFormPanel({ user, heading = 'Submit feedback', compact = false, onSubmitted }) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submittedFeedback, setSubmittedFeedback] = useState(null);
  const emailNotification = submittedFeedback?.emailNotification;

  const characterCount = formData.message.length;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const { data } = await api.post('/feedbacks', formData);
      setSubmittedFeedback(data);
      setSuccess('Feedback submitted successfully. Your response has been recorded.');
      setFormData((current) => ({ ...current, message: '' }));
      onSubmitted?.(data);
    } catch (submitError) {
      setError(getApiError(submitError, 'Could not submit feedback'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-form-panel">
      <div className="section-heading-compact">
        <h2>{heading}</h2>
        <p>Share product issues, praise, or suggestions in one place.</p>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}
      {emailNotification ? (
        <Alert type={emailNotification.sent ? 'success' : 'warning'}>
          <div className="alert-copy">
            <span>{emailNotification.message}</span>
            {emailNotification.previewUrl ? (
              <a href={emailNotification.previewUrl} target="_blank" rel="noreferrer">
                Open email preview
              </a>
            ) : null}
          </div>
        </Alert>
      ) : null}

      <form className="stack-form" onSubmit={handleSubmit}>
        <Input
          label="Name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email"
          required
        />
        <Input
          label="Message"
          as="textarea"
          name="message"
          rows={compact ? '6' : '7'}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your feedback in at least 10 characters"
          hint={`${characterCount}/400 characters`}
          maxLength="400"
          required
        />

        <Button type="submit" loading={loading}>
          Submit Feedback
        </Button>
      </form>

      {submittedFeedback ? (
        <div className="submission-summary">
          <div className="submission-summary__row">
            <span>Status</span>
            <span className={`badge badge--${submittedFeedback.intent}`}>{submittedFeedback.intent}</span>
          </div>
          <div className="submission-summary__row">
            <span>Submitted at</span>
            <strong>{formatDate(submittedFeedback.createdAt)}</strong>
          </div>
          {emailNotification ? (
            <div className="submission-summary__row submission-summary__row--stacked">
              <span>Email</span>
              <strong>{emailNotification.provider === 'ethereal' ? 'Ethereal preview' : 'Configured SMTP'}</strong>
            </div>
          ) : null}
          <div className="submission-summary__message">
            <span>Message</span>
            <p>{submittedFeedback.message}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default FeedbackFormPanel;
