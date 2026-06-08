import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FeedbackCard from '../components/FeedbackCard.jsx';
import Modal from '../components/Modal.jsx';
import { useAuth } from '../hooks/useAuth.js';
import api from '../services/api.js';
import { getApiError } from '../utils/format.js';

function FeedbackListPage({ scope = 'all' }) {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [selectedFeedbackId, setSelectedFeedbackId] = useState('');

  const selectedFeedback = useMemo(
    () => feedbacks.find((item) => item._id === selectedFeedbackId),
    [feedbacks, selectedFeedbackId]
  );

  const loadFeedbacks = useCallback(async ({ showLoader = true } = {}) => {
    try {
      if (showLoader) {
        setLoading(true);
      }
      const { data } = await api.get('/feedbacks');
      const filteredFeedbacks =
        scope === 'mine' && user ? data.filter((item) => item.userTo?._id === user.id) : data;

      setFeedbacks(filteredFeedbacks);
      setError('');
    } catch (loadError) {
      setError(getApiError(loadError, 'Failed to load feedbacks'));
    } finally {
      setLoading(false);
    }
  }, [scope, user]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      await loadFeedbacks({ showLoader: false });
    };

    fetchFeedbacks();
  }, [loadFeedbacks]);

  const pageCopy =
    scope === 'mine'
      ? {
          kicker: 'My feedbacks',
          title: 'Review only the feedback entries you submitted.',
          emptyTitle: 'No personal feedback entries found',
          emptyDescription: 'Submit a new message to populate your personal list.',
        }
      : {
          kicker: 'Feedback directory',
          title: 'Browse all customer responses in one place.',
          emptyTitle: 'No feedback entries found',
          emptyDescription: 'Submit a new message to populate this list.',
        };

  if (scope === 'all' && user?.role === 'user') {
    return <Navigate to="/my-feedbacks" replace />;
  }

  const confirmDelete = async () => {
    if (!selectedFeedbackId) {
      return;
    }

    try {
      setDeletingId(selectedFeedbackId);
      await api.delete(`/feedbacks/${selectedFeedbackId}`);
      setFeedbacks((current) => current.filter((item) => item._id !== selectedFeedbackId));
      setSelectedFeedbackId('');
    } catch (deleteError) {
      setError(getApiError(deleteError, 'Failed to delete feedback'));
    } finally {
      setDeletingId('');
    }
  };

  return (
    <section className="page-stack">
      <div className="section-block">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">{pageCopy.kicker}</span>
            <h2>{pageCopy.title}</h2>
          </div>
          <Button variant="secondary" onClick={loadFeedbacks}>
            Refresh
          </Button>
        </div>

        {error ? <Alert type="error">{error}</Alert> : null}

        {loading ? (
          <div className="feedback-grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="skeleton-card" />
            ))}
          </div>
        ) : feedbacks.length === 0 ? (
          <EmptyState
            title={pageCopy.emptyTitle}
            description={pageCopy.emptyDescription}
            action={
              <Link className="button button--primary" to={user ? '/submit-feedback' : '/login'}>
                {user ? 'Submit feedback' : 'Login to submit'}
              </Link>
            }
          />
        ) : (
          <div className="feedback-grid">
            {feedbacks.map((feedback) => {
              const canDelete = Boolean(
                user && (user.role === 'admin' || user.id === feedback.userTo?._id)
              );

              return (
                <FeedbackCard
                  key={feedback._id}
                  feedback={feedback}
                  canDelete={canDelete}
                  onDelete={setSelectedFeedbackId}
                  deletingId={deletingId}
                />
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(selectedFeedback)}
        title="Delete feedback"
        onClose={() => setSelectedFeedbackId('')}
        onConfirm={confirmDelete}
        confirmLabel={deletingId ? 'Deleting...' : 'Delete'}
      >
        <p>
          Are you sure you want to delete feedback from <strong>{selectedFeedback?.name}</strong>?
          This action cannot be undone.
        </p>
      </Modal>
    </section>
  );
}

export default FeedbackListPage;
