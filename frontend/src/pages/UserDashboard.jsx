import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FeedbackCard from '../components/FeedbackCard.jsx';
import FeedbackFormPanel from '../components/FeedbackFormPanel.jsx';
import Loader from '../components/Loader.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../hooks/useAuth.js';
import api from '../services/api.js';
import { getApiError } from '../utils/format.js';

function UserDashboard() {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMyFeedbacks = useCallback(async ({ showLoader = true } = {}) => {
    try {
      if (showLoader) {
        setLoading(true);
      }
      const { data } = await api.get('/feedbacks');
      const myFeedbacks = data.filter((item) => item.userTo?._id === user.id);
      setFeedbacks(myFeedbacks);
      setError('');
    } catch (loadError) {
      setError(getApiError(loadError, 'Failed to load your dashboard'));
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    const fetchDashboard = async () => {
      await loadMyFeedbacks({ showLoader: false });
    };

    fetchDashboard();
  }, [loadMyFeedbacks]);

  const stats = useMemo(() => {
    return {
      total: feedbacks.length,
      positive: feedbacks.filter((item) => item.intent === 'positive').length,
      negative: feedbacks.filter((item) => item.intent === 'negative').length,
      neutral: feedbacks.filter((item) => item.intent === 'neutral').length,
    };
  }, [feedbacks]);

  const recentFeedbacks = feedbacks.slice(0, 4);

  if (loading) {
    return <Loader label="Loading your dashboard..." />;
  }

  return (
    <div className="page-stack">
      <section className="section-block dashboard-hero">
        <div>
          <span className="section-kicker">User dashboard</span>
          <h2>Welcome back, {user.name}.</h2>
          <p>Submit feedback and track your previous responses.</p>
        </div>
        <Link className="button button--primary" to="/submit-feedback">
          Submit New Feedback
        </Link>
      </section>

      {error ? <Alert type="error">{error}</Alert> : null}

      <section className="section-block">
        <div className="stats-grid stats-grid--home user-stats-grid">
          <StatCard title="My Total Feedbacks" value={stats.total} helper="All of your submissions" />
          <StatCard title="My Positive Feedbacks" value={stats.positive} tone="positive" helper="Helpful positive signals" />
          <StatCard title="My Negative Feedbacks" value={stats.negative} tone="negative" helper="Issues you reported" />
          <StatCard title="My Neutral Feedbacks" value={stats.neutral} helper="Open-ended feedback" />
        </div>
      </section>

      <section className="dashboard-main-grid">
        <div className="section-block">
          <div className="section-heading-row">
            <div>
              <span className="section-kicker">My recent feedbacks</span>
              <h2>Latest responses you submitted</h2>
            </div>
            <Link className="button button--secondary" to="/my-feedbacks">
              View All
            </Link>
          </div>

          {recentFeedbacks.length ? (
            <div className="feedback-grid feedback-grid--dashboard">
              {recentFeedbacks.map((feedback) => (
                <FeedbackCard key={feedback._id} feedback={feedback} canDelete={false} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No feedback submitted yet"
              description="Create your first feedback entry to start tracking your sentiment history."
              action={<Link className="button button--primary" to="/submit-feedback">Submit feedback</Link>}
            />
          )}
        </div>

        <aside className="section-block section-block--aside sticky-panel">
          <FeedbackFormPanel user={user} heading="Submit feedback" compact onSubmitted={loadMyFeedbacks} />
        </aside>
      </section>
    </div>
  );
}

export default UserDashboard;
