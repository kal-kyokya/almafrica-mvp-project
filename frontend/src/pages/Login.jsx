import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(username, password);
      navigate('/profile');
    } catch {
      setError('Invalid credentials.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="auth-card" aria-labelledby="login-title">
        <p className="eyebrow">Welcome back</p>
        <h1 id="login-title">Sign in to Almafrica</h1>
        <p>Google SSO is the fastest path in production; JWT login remains available for local assessment.</p>
        <a className="google-button" href={`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'}/auth/google/`}>
          <span className="google-mark" aria-hidden="true">G</span>
          Continue with Google
        </a>
        <p className="divider">or sign in with credentials</p>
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
        {error && <p role="alert">{error}</p>}
        <p>New here? <Link to="/register">Create an account</Link>.</p>
      </section>
    </main>
  );
}
