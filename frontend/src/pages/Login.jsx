import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getAuthProviders } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialAuthError = new URLSearchParams(location.search).get('auth_error') || '';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [providers, setProviders] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  useEffect(() => {
    if (location.search || location.state?.notice) {
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.search, location.state, navigate]);

  useEffect(() => {
    getAuthProviders()
      .then(setProviders)
      .catch(() => setProviders({
        google: {
          available: false,
          message: 'Google Sign-In status could not be loaded. Use email and password sign-in for this demo.',
        },
      }));
  }, []);

  useEffect(() => {
    getAuthProviders()
      .then(setProviders)
      .catch(() => setProviders({
        google: {
          available: false,
          message: 'Google Sign-In status could not be loaded. Use email and password sign-in for this demo.',
        },
      }));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setNotice('');
    setIsSubmitting(true);

    try {
      await login(username, password);
      navigate('/home');
    } catch {
      setError('Invalid credentials.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const google = providers?.google;
  const googleUrl = google?.login_url || `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'}/auth/google/`;

  return (
    <main className="page-shell">
      <section className="auth-card" aria-labelledby="login-title">
        <p className="eyebrow">Welcome back</p>
        <h1 id="login-title">Sign in to Almafrica</h1>
        <p>Google SSO is the fastest path in production; JWT login remains available for local assessment.</p>
        <form className="form-stack" onSubmit={submit}>
          <label>
            <span className="label-text">Username</span>
            <input autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>
          <label>
            <span className="label-text">Password</span>
            <input autoComplete="current-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <p className="divider">Sign in with credentials or</p>
        {google?.available ? (
          <a className="google-button" href={googleUrl}>
            <span className="google-mark" aria-hidden="true">G</span>
            Continue with Google
          </a>
        ) : (
          <div className="google-button unavailable" role="status" aria-live="polite">
            <span className="google-mark" aria-hidden="true">G</span>
            <span>{google?.message || 'Checking Google Sign-In availability…'}</span>
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        <p>New here? <Link to="/register">Create an account</Link>.</p>
      </section>
    </main>
  );
}
