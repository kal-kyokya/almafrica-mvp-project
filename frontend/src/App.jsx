import { lazy, Suspense } from 'react';
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AuthCallback = lazy(() => import('./pages/AuthCallback'));
const Home = lazy(() => import('./pages/Home'));
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Profile = lazy(() => import('./pages/Profile'));
const Register = lazy(() => import('./pages/Register'));

function Nav() {
  const { isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <nav className="top-nav" aria-label="Primary navigation">
      <NavLink to={isAuthenticated ? '/home' : '/'} className="brand" end>
        <span className="brand-mark" aria-hidden="true">A</span>
        <span>Almafrica</span>
      </NavLink>
      <div className="nav-links">
        <h6>
	    <i>
		<a href="https://almafrica.com/en"
		   target="_blank"
		   rel="noopener noreferrer">
		    Almafrica Official website
		</a>
	    </i>
	</h6>
        {!isAuthenticated && <NavLink to="/login">Login</NavLink>}
        {!isAuthenticated && <NavLink to="/register" className="nav-cta">Get started</NavLink>}
        {isAuthenticated && <NavLink to="/home">Home</NavLink>}
        {isAuthenticated && <NavLink to="/profile">Profile</NavLink>}
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        {isAuthenticated && <button className="link-button" onClick={logout}>Log out</button>}
      </div>
    </nav>
  );
}

function AppRoutes() {
  return (
    <Suspense fallback={<main className="page-shell"><p className="status-card" role="status">Loading page…</p></main>}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Nav />
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
