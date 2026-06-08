import { useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiError } from '../utils/format.js';

function LoginPage() {
  const rememberedEmail = localStorage.getItem('remembered_email') || '';
  const [formData, setFormData] = useState({ email: rememberedEmail, password: '' });
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login, authLoading, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fallbackRedirect = user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';

  const validation = useMemo(() => {
    return {
      email: formData.email && !/\S+@\S+\.\S+/.test(formData.email) ? 'Enter a valid email address.' : '',
      password:
        formData.password && formData.password.length < 6
          ? 'Password must be at least 6 characters.'
          : '',
    };
  }, [formData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (validation.email || validation.password) {
      setError('Please fix the highlighted fields before continuing.');
      return;
    }

    try {
      const data = await login(formData);

      if (rememberMe) {
        localStorage.setItem('remembered_email', formData.email);
      } else {
        localStorage.removeItem('remembered_email');
      }

      setSuccess('Login successful. Redirecting...');
      const nextRoute =
        location.state?.from?.pathname ||
        (data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');

      setTimeout(() => navigate(nextRoute, { replace: true }), 500);
    } catch (submitError) {
      setError(getApiError(submitError, 'Login failed'));
    }
  };

  if (isAuthenticated && user) {
    return <Navigate to={fallbackRedirect} replace />;
  }

  return (
    <section className="auth-page">
      <div className="auth-card auth-card--split">
        <div className="auth-card__intro">
          <span className="section-kicker">Welcome back</span>
          <h1>Sign in to manage feedback with your team.</h1>
          <p>Access your dashboard, review messages, and keep product feedback organized.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="section-heading-compact">
            <h2>Login</h2>
            <p>Use your registered email and password.</p>
          </div>

          {error ? <Alert type="error">{error}</Alert> : null}
          {success ? <Alert type="success">{success}</Alert> : null}

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={validation.email}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={validation.password}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            rightElement={
              <button
                type="button"
                className="text-button"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            }
          />

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember me</span>
          </label>

          <Button type="submit" loading={authLoading}>
            Login
          </Button>

          <p className="form-caption">
            Do not have an account? <Link to="/register">Create one</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default LoginPage;
