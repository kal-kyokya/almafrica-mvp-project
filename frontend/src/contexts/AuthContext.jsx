import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, login as apiLogin, setAuthToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(() => JSON.parse(localStorage.getItem('authTokens') || 'null'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(tokens?.access));

  useEffect(() => {
    let ignore = false;
    setAuthToken(tokens?.access);

    if (tokens?.access) {
      getMe()
        .then((nextUser) => {
          if (!ignore) setUser(nextUser);
        })
        .catch(() => {
          if (!ignore) setUser(null);
        })
        .finally(() => {
          if (!ignore) setLoading(false);
        });
    } else {
      queueMicrotask(() => {
        if (!ignore) {
          setUser(null);
          setLoading(false);
        }
      });
    }

    return () => {
      ignore = true;
    };
  }, [tokens]);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    const next = await apiLogin(username, password);
    localStorage.setItem('authTokens', JSON.stringify(next));
    setTokens(next);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('authTokens');
    setTokens(null);
    setUser(null);
    setAuthToken(null);
  }, []);

  const refreshUser = useCallback(async () => {
    setUser(await getMe());
  }, []);

  const value = useMemo(() => ({
    user,
    tokens,
    loading,
    isAuthenticated: Boolean(tokens?.access),
    isAdmin: Boolean(user?.profile?.is_admin),
    login,
    logout,
    refreshUser,
  }), [user, tokens, loading, login, logout, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
