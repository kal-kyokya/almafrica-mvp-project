import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuthProviders, register } from '../services/api';

const fields = [
  { name: 'username', label: 'Username', type: 'text', autoComplete: 'username' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
];

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', name: '', password: '' });
  const [error, setError] = useState('');
  const [providers, setProviders] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    getAuthProviders()
      .then(setProviders)
      .catch(() => setProviders({
        google: {
          available: false,
          message: 'Google Sign-In status could not be loaded. Create a local account for this demo.',
        },
      }));
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await register(form);
      navigate('/login', {
        state: {
          notice: 'Account created successfully. A welcome email is on its way—check the development console when using the local email backend.',
        },
      });
    } catch (err) {
      setError(err.response?.data?.email?.[0] || 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const google = providers?.google;
  const googleUrl = google?.login_url || `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'}/auth/google/`;

  return (
    <main className="page-shell">
      <section className="auth-card" aria-labelledby="register-title">
        <p className="eyebrow">Transform African Agriculture</p>
        <h1 id="register-title">Create your account</h1>
        <p>Use Google for the smoothest onboarding experience, or create a local account for assessment.</p>
        <form className="form-stack" onSubmit={submit}>
          {fields.map((field) => (
            <label key={field.name}>
              <span className="label-text">{field.label}</span>
              <input type={field.type} autoComplete={field.autoComplete} value={form[field.name]} onChange={(e) => set(field.name, e.target.value)} required />
            </label>
          ))}
          <button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="divider">Register with email or</p>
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
        <p>Already have an account? <Link to="/login">Sign in</Link>.</p>
      </section>
    </main>
  );
}
