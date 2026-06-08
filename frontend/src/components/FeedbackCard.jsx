import { formatDate, getRelativeTime } from '../utils/format.js';
import Button from './Button.jsx';

function FeedbackCard({ feedback, canDelete, onDelete, deletingId }) {
  return (
    <article className="feedback-card">
      <div className="feedback-card__header">
        <div>
          <h3>{feedback.name}</h3>
          <p>{feedback.email}</p>
        </div>
        <span className={`badge badge--${feedback.intent}`}>{feedback.intent}</span>
      </div>
      <p className="feedback-card__message">{feedback.message}</p>
      <div className="feedback-card__footer">
        <div className="feedback-card__meta">
          <span>{getRelativeTime(feedback.createdAt)}</span>
          <span>{formatDate(feedback.createdAt)}</span>
        </div>
        {canDelete && (
          <Button
            variant="danger"
            onClick={() => onDelete(feedback._id)}
            disabled={deletingId === feedback._id}
          >
            {deletingId === feedback._id ? 'Deleting...' : 'Delete'}
          </Button>
        )}
      </div>
    </article>
  );
}

export default FeedbackCard;
