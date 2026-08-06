import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function GoogleIcon() { return <span aria-hidden="true" className="google-mark">G</span>; }
export function GoogleButton() { const { continueWithGoogle } = useAuth(); return <button className="google-button" onClick={continueWithGoogle}><GoogleIcon />Continue with Google</button>; }

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to="/home" replace />;
  const submit = async (event) => { event.preventDefault(); setError(''); try { await login(form.email, form.password); navigate('/home', { replace: true }); } catch (err) { setError(err.response?.data?.detail || 'Unable to log in.'); } };
  return <main className="auth-card"><h1>Welcome back</h1><p>Sign in to continue your learning journey.</p><GoogleButton /><div className="divider">or</div><form onSubmit={submit}><label>Email<input type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/></label>{error && <p role="alert" className="error">{error}</p>}<button className="primary-button" type="submit">Log in</button></form><p>New here? <Link to="/register">Create an account</Link></p></main>;
}
