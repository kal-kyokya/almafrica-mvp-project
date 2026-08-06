import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Register from './pages/Register';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

function Nav() {
    const { isAuthenticated, isAdmin } = useAuth();

    return (
	<nav>
	    <Link to="/">
		Home
	    </Link>

	    {!isAuthenticated && <Link to="/login">
				     Login
				 </Link>}

	    {isAuthenticated && <Link to="/profile">
				    Profile
				</Link>}

	    {isAdmin && <Link to="/admin">
			    Admin
			</Link>}
	</nav>
    );
}

export default function App() {
    return (
	<AuthProvider>
	    <BrowserRouter>
		<Nav/>
		<Routes>
		    <Route path="/" element={<Landing/>}/>
		    <Route path="/login" element={<Login/>}/>
		    <Route path="/register" element={<Register/>}/>
		    <Route path="/profile" element={<ProtectedRoute>
							<Profile/>
						    </ProtectedRoute>}/>
		    <Route path="/admin" element={<ProtectedRoute adminOnly>
						      <AdminDashboard/>
						  </ProtectedRoute>}/>
		</Routes>
	    </BrowserRouter>
	</AuthProvider>
    );
}
