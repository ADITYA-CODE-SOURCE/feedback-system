import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../hooks/useAuth.js';

const featureItems = [
  ['Secure Authentication', 'JWT + bcryptjs'],
  ['Feedback Tracking', 'Positive, Negative, Neutral sentiment'],
  ['Admin Controls', 'Dashboard, Analytics, Delete Access'],
  ['MongoDB Storage', 'Secure cloud database'],
  ['Email Notifications', 'Nodemailer integration'],
  ['Responsive Experience', 'Mobile-first design'],
];

function HomePage() {
  const { isAuthenticated, user } = useAuth();
  const dashboardRoute = user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';

  return (
    <div className="page-stack">
      <section className="hero-section">
        <div className="hero-section__content">
          <span className="section-kicker">Feedback management platform</span>
          <h1>Collect, review, and manage customer feedback in one place.</h1>
          <p>
            A modern feedback platform that helps teams gather insights, analyze sentiment,
            and improve products.
          </p>
          <div className="hero-section__actions">
            <Link className="button button--primary" to={isAuthenticated ? dashboardRoute : '/register'}>
              Get Started
            </Link>
            <Link className="button button--secondary" to={isAuthenticated ? dashboardRoute : '/login'}>
              {isAuthenticated ? 'Open Dashboard' : 'Login'}
            </Link>
          </div>
        </div>

        <div className="hero-section__panel">
          <div className="preview-card">
            <div className="preview-card__row">
              <span>User workflow</span>
              <span className="badge badge--neutral">Role based</span>
            </div>
            <strong>2</strong>
            <p>Two clean workspaces: a user dashboard and an admin dashboard.</p>
          </div>
          <div className="preview-list">
            <div>
              <span>User view</span>
              <strong>Own</strong>
            </div>
            <div>
              <span>Admin view</span>
              <strong>All</strong>
            </div>
            <div>
              <span>Security</span>
              <strong>JWT</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">Platform highlights</span>
            <h2>Everything your feedback workflow needs.</h2>
          </div>
        </div>
        <div className="feature-grid">
          {featureItems.map(([title, description]) => (
            <article key={title} className="feature-card">
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">Statistics preview</span>
            <h2>Role-aware product workflow.</h2>
          </div>
        </div>
        <div className="stats-grid stats-grid--home">
          <StatCard title="User dashboard" value="Own feedbacks" helper="Users see only their submissions" />
          <StatCard title="Admin dashboard" value="All feedbacks" tone="positive" helper="Admins see full platform analytics" />
          <StatCard title="Delete access" value="Owner / Admin" tone="negative" helper="Owner can delete own, admin can delete all" />
          <StatCard title="Notifications" value="Email ready" tone="default" helper="SMTP-based confirmation support" />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-row">
          <div>
            <span className="section-kicker">Access model</span>
            <h2>Feedback visibility is separated by role.</h2>
          </div>
          <Link className="text-link" to={isAuthenticated ? '/submit-feedback' : '/login'}>
            {isAuthenticated ? 'Go to workspace' : 'Login to continue'}
          </Link>
        </div>
        <EmptyState
          title="Normal users do not browse all platform feedback"
          description="Users submit feedback and review only their own entries. Admins can manage all feedbacks and analytics from the admin dashboard."
          action={
            <Link className="button button--secondary" to={isAuthenticated ? '/dashboard' : '/register'}>
              {isAuthenticated ? 'Open dashboard' : 'Create account'}
            </Link>
          }
        />
      </section>
    </div>
  );
}

export default HomePage;
