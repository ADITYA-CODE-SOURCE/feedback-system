import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiError, getPasswordStrength } from '../utils/format.js';

function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register, authLoading, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const passwordStrength = useMemo(() => getPasswordStrength(formData.password), [formData.password]);

  const validation = useMemo(() => {
    return {
      name: formData.name && formData.name.trim().length < 2 ? 'Enter your full name.' : '',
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

    if (validation.name || validation.email || validation.password) {
      setError('Please complete the form with valid details.');
      return;
    }

    try {
      const data = await register(formData);
      setSuccess('Registration successful. Redirecting to your dashboard...');
      setTimeout(
        () => navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'),
        600
      );
    } catch (submitError) {
      setError(getApiError(submitError, 'Registration failed'));
    }
  };

  if (isAuthenticated && user) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
  }

  return (
    <section className="auth-page">
      <div className="auth-card auth-card--split">
        <div className="auth-card__intro">
          <span className="section-kicker">Create your workspace account</span>
          <h1>Start collecting feedback with a simple, secure flow.</h1>
          <p>Register once to submit feedback, review your entries, and access admin tools if enabled.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="section-heading-compact">
            <h2>Register</h2>
            <p>Use a professional email and a secure password.</p>
          </div>

          {error ? <Alert type="error">{error}</Alert> : null}
          {success ? <Alert type="success">{success}</Alert> : null}

          <Input
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={validation.name}
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />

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

          <div>
            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={validation.password}
              hint="Use at least 6 characters with numbers for stronger security."
              placeholder="Create a password"
              autoComplete="new-password"
              required
            />
            <div className="strength-meter">
              <div className={`strength-meter__bar strength-meter__bar--${passwordStrength.tone}`} />
            </div>
            <p className={`strength-meter__label strength-meter__label--${passwordStrength.tone}`}>
              Password strength: {passwordStrength.label}
            </p>
          </div>

          <Button type="submit" loading={authLoading}>
            Register
          </Button>

          <p className="form-caption">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default RegisterPage;
