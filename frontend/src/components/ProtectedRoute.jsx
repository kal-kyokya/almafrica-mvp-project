import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return <main className="page-shell"><p className="status-card" role="status">Loading your session…</p></main>;
  }

  if (!isAuthenticated) return <Navigate to="/register" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/home" replace />;

  return children;
}
