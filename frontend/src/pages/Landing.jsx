import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
export default function Landing() { const { isAuthenticated } = useAuth(); return <Navigate to={isAuthenticated ? '/home' : '/login'} replace />; }
