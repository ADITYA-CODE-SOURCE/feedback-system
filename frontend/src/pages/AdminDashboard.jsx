import { useCallback, useEffect, useMemo, useState } from 'react';
import Alert from '../components/Alert.jsx';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';
import Loader from '../components/Loader.jsx';
import StatCard from '../components/StatCard.jsx';
import api from '../services/api.js';
import { formatDate, getApiError } from '../utils/format.js';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [selectedFeedbackId, setSelectedFeedbackId] = useState('');

  const loadDashboard = useCallback(async () => {
    try {
      const [statsResponse, feedbackResponse] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/feedbacks'),
      ]);

      setStats(statsResponse.data);
      setFeedbacks(feedbackResponse.data);
      setError('');
    } catch (loadError) {
      setError(getApiError(loadError, 'Failed to load dashboard data'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchDashboard = async () => {
      await loadDashboard();
    };

    fetchDashboard();
  }, [loadDashboard]);

  const recentFeedbacks = feedbacks.slice(0, 5);
  const selectedFeedback = useMemo(
    () => feedbacks.find((item) => item._id === selectedFeedbackId),
    [feedbacks, selectedFeedbackId]
  );

  const handleDelete = async () => {
    if (!selectedFeedbackId) {
      return;
    }

    try {
      setDeletingId(selectedFeedbackId);
      await api.delete(`/feedbacks/${selectedFeedbackId}`);
      setFeedbacks((current) => current.filter((item) => item._id !== selectedFeedbackId));
      setStats((current) => {
        if (!current || !selectedFeedback) {
          return current;
        }

        return {
          ...current,
          totalFeedbacks: Math.max(current.totalFeedbacks - 1, 0),
          positiveFeedbacks:
            selectedFeedback.intent === 'positive'
              ? Math.max(current.positiveFeedbacks - 1, 0)
              : current.positiveFeedbacks,
          negativeFeedbacks:
            selectedFeedback.intent === 'negative'
              ? Math.max(current.negativeFeedbacks - 1, 0)
              : current.negativeFeedbacks,
          neutralFeedbacks:
            selectedFeedback.intent === 'neutral'
              ? Math.max(current.neutralFeedbacks - 1, 0)
              : current.neutralFeedbacks,
        };
      });
      setSelectedFeedbackId('');
    } catch (deleteError) {
      setError(getApiError(deleteError, 'Failed to delete feedback'));
    } finally {
      setDeletingId('');
    }
  };

  if (loading) {
    return <Loader label="Loading dashboard..." />;
  }

  return (
    <div className="page-stack">
      <section className="section-block dashboard-hero">
        <div>
          <span className="section-kicker">Admin dashboard</span>
          <h2>Welcome Admin</h2>
          <p>Monitor customer feedback and platform activity.</p>
        </div>
        <Button variant="secondary" onClick={() => loadDashboard()}>
          Refresh Data
        </Button>
      </section>

      {error ? <Alert type="error">{error}</Alert> : null}

      {stats ? (
        <section className="section-block">
          <div className="stats-grid">
            <StatCard title="Total Registered Users" value={stats.totalUsers} helper="Registered accounts" />
            <StatCard title="Total Feedback Entries" value={stats.totalFeedbacks} helper="All entries" />
            <StatCard title="Positive Feedbacks" value={stats.positiveFeedbacks} tone="positive" helper="Healthy sentiment" />
            <StatCard title="Negative Feedbacks" value={stats.negativeFeedbacks} tone="negative" helper="Needs review" />
            <StatCard title="Neutral Feedbacks" value={stats.neutralFeedbacks} helper="Open-ended responses" />
          </div>
        </section>
      ) : null}

      <section className="dashboard-grid">
        <div className="section-block">
          <div className="section-heading-row">
            <div>
              <span className="section-kicker">Recent feedback</span>
              <h2>Latest incoming messages</h2>
            </div>
          </div>

          {recentFeedbacks.length ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Sentiment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentFeedbacks.map((feedback) => (
                    <tr key={feedback._id}>
                      <td>{feedback.name}</td>
                      <td>{feedback.email}</td>
                      <td>
                        <span className={`badge badge--${feedback.intent}`}>{feedback.intent}</span>
                      </td>
                      <td>{formatDate(feedback.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title="No feedback activity"
              description="Recent feedback will appear here once users start sending responses."
            />
          )}
        </div>

        <div className="section-block">
          <div className="section-heading-row">
            <div>
              <span className="section-kicker">Sentiment distribution</span>
              <h2>Current response mix</h2>
            </div>
          </div>

          <div className="distribution-list">
            <div className="distribution-item">
              <div>
                <strong>Positive</strong>
                <p>Feedback with encouraging product signals</p>
              </div>
              <span>{stats?.positiveFeedbacks ?? 0}</span>
            </div>
            <div className="distribution-item">
              <div>
                <strong>Negative</strong>
                <p>Feedback that highlights issues or poor experiences</p>
              </div>
              <span>{stats?.negativeFeedbacks ?? 0}</span>
            </div>
            <div className="distribution-item">
              <div>
                <strong>Neutral</strong>
                <p>Messages without strong positive or negative sentiment</p>
              </div>
              <span>{stats?.neutralFeedbacks ?? 0}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">All feedback management</span>
            <h2>Manage all feedback entries</h2>
          </div>
        </div>

        {feedbacks.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Sentiment</th>
                  <th>Created date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((feedback) => (
                  <tr key={feedback._id}>
                    <td>{feedback.name}</td>
                    <td>{feedback.email}</td>
                    <td className="table-message-cell">{feedback.message}</td>
                    <td>
                      <span className={`badge badge--${feedback.intent}`}>{feedback.intent}</span>
                    </td>
                    <td>{formatDate(feedback.createdAt)}</td>
                    <td>
                      <Button
                        variant="danger"
                        onClick={() => setSelectedFeedbackId(feedback._id)}
                        disabled={deletingId === feedback._id}
                      >
                        {deletingId === feedback._id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No feedback available"
            description="Feedback management will appear here after users submit their responses."
          />
        )}
      </section>

      <Modal
        open={Boolean(selectedFeedback)}
        title="Delete feedback"
        onClose={() => setSelectedFeedbackId('')}
        onConfirm={handleDelete}
        confirmLabel={deletingId ? 'Deleting...' : 'Delete'}
      >
        <p>
          Are you sure you want to delete feedback from <strong>{selectedFeedback?.name}</strong>?
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

export default AdminDashboard;
