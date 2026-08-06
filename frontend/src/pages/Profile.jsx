import { useAuth } from '../contexts/AuthContext';
export default function Profile() { const { user, logout } = useAuth(); return <main><h1>Profile</h1><p>{user?.email}</p><button onClick={logout}>Log out</button></main>; }
