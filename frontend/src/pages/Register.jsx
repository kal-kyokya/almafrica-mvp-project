import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GoogleButton } from './Login';

export default function Register() {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to="/home" replace />;
  const submit = async (event) => { event.preventDefault(); setError(''); try { await register(form.email, form.password, form.username); navigate('/home', { replace: true }); } catch (err) { setError(err.response?.data?.detail || 'Unable to create account.'); } };
  return <main className="auth-card"><h1>Create your account</h1><p>Start quickly with Google or use email and password.</p><GoogleButton /><div className="divider">or</div><form onSubmit={submit}><label>Name<input value={form.username} onChange={(e)=>setForm({...form,username:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/></label>{error && <p role="alert" className="error">{error}</p>}<button className="primary-button" type="submit">Create account</button></form><p>Already have an account? <Link to="/login">Log in</Link></p></main>;
}
