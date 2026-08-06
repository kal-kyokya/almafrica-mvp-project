import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

const fields = [
  { name: 'username', label: 'Username', type: 'text', autoComplete: 'username' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
];

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', name: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  async function submit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.email?.[0] || 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="auth-card" aria-labelledby="register-title">
        <p className="eyebrow">Transform African Agriculture</p>
        <h1 id="register-title">Create your account</h1>
        <p>Use Google for the smoothest onboarding experience, or create a local account for assessment.</p>
        <a className="google-button" href={`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'}/auth/google/`}>
          <span className="google-mark" aria-hidden="true">G</span>
          Continue with Google
        </a>
        <p className="divider">or register with email</p>
        <form className="form-stack" onSubmit={submit}>
          {fields.map((field) => (
            <label key={field.name}>
              <span className="label-text">{field.label}</span>
              <input type={field.type} autoComplete={field.autoComplete} value={form[field.name]} onChange={(e) => set(field.name, e.target.value)} required />
            </label>
          ))}
          <button className="primary-button" disabled={isSubmitting}>{isSubmitting ? 'Creating account…' : 'Create account'}</button>
        </form>
        {error && <p role="alert">{error}</p>}
        <p>Already have an account? <Link to="/login">Sign in</Link>.</p>
      </section>
    </main>
  );
}
