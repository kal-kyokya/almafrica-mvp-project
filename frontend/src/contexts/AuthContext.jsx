/* eslint-disable react-refresh/only-export-components, react-hooks/set-state-in-effect */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { API_BASE_URL, api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) { setLoading(false); return; }
    api.get('/api/auth/me/').then(({ data }) => setUser(data)).catch(() => {
      localStorage.removeItem('accessToken'); localStorage.removeItem('refreshToken');
    }).finally(() => setLoading(false));
  }, []);

  const saveSession = (data) => {
    localStorage.setItem('accessToken', data.access);
    localStorage.setItem('refreshToken', data.refresh);
    setUser(data.user);
  };

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: Boolean(user?.is_staff || user?.is_superuser),
    async login(email, password) { const { data } = await api.post('/api/auth/login/', { email, password }); saveSession(data); },
    async register(email, password, username) { const { data } = await api.post('/api/auth/register/', { email, password, username }); saveSession(data); },
    continueWithGoogle() { window.location.assign(`${API_BASE_URL}/auth/login/google-oauth2/`); },
    logout() { localStorage.removeItem('accessToken'); localStorage.removeItem('refreshToken'); setUser(null); },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
