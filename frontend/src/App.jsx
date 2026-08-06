import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AdminDashboard from './pages/AdminDashboard';
import AuthCallback from './pages/AuthCallback';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Register from './pages/Register';

function Nav() {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  return <nav className="top-nav" aria-label="Primary"><Link to={isAuthenticated ? '/home' : '/login'} className="brand">Almafrica</Link><div className="nav-links">{!isAuthenticated && <Link to="/login">Login</Link>}{!isAuthenticated && <Link to="/register">Register</Link>}{isAuthenticated && <Link to="/home">Home</Link>}{isAuthenticated && <Link to="/profile">Profile</Link>}{isAdmin && <Link to="/admin">Admin</Link>}{isAuthenticated && <button className="link-button" onClick={logout}>Log out</button>}</div></nav>;
}

export default function App() {
  return <ErrorBoundary><AuthProvider><BrowserRouter><Nav /><Routes><Route path="/" element={<Landing />} /><Route path="/auth/callback" element={<AuthCallback />} /><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /><Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} /><Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /><Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></BrowserRouter></AuthProvider></ErrorBoundary>;
}
