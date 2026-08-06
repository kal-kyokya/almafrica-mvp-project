import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    
    if (loading) return <p>Loading...</p>;

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    if (adminOnly && !isAdmin) return <Navigate to="/profile" replace />;

    return children;
}
