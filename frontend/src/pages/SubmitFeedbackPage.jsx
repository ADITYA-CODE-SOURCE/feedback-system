import FeedbackFormPanel from '../components/FeedbackFormPanel.jsx';
import { useAuth } from '../hooks/useAuth.js';

function SubmitFeedbackPage() {
  const { user } = useAuth();

  return (
    <div className="page-stack page-stack--two-column">
      <section className="section-block section-block--form">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">Feedback submission</span>
            <h2>Share what is working and what needs improvement.</h2>
          </div>
        </div>
        <FeedbackFormPanel user={user} />
      </section>

      <aside className="section-block section-block--aside">
        <div className="section-heading-compact">
          <h2>Submission details</h2>
          <p>Your latest result appears here after a successful submission.</p>
        </div>
        <div className="info-panel">
          <p>
            Feedback is linked to your account. You can review it later in My Feedbacks and delete
            only your own entries.
          </p>
        </div>
      </aside>
    </div>
  );
}

export default SubmitFeedbackPage;
