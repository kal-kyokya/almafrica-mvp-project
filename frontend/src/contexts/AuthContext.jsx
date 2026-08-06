import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, login as apiLogin, setAuthToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [tokens, setTokens] = useState(
	() => JSON.parse(localStorage.getItem('authTokens') || 'null')
    );
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(tokens?.access));

    useEffect(() => {
	setAuthToken(tokens?.access);

	if (tokens?.access) getMe().then(setUser).finally(() => setLoading(false)); else setLoading(false); }, [tokens]);

    async function login(username, password) {
	const next = await apiLogin(username, password);
	localStorage.setItem('authTokens', JSON.stringify(next));
	setTokens(next);
    }

    function logout() {
	localStorage.removeItem('authTokens');
	setTokens(null);
	setUser(null);
	setAuthToken(null);
    }

    const value = useMemo(() => ({
	user,
	tokens,
	loading,
	isAuthenticated: Boolean(tokens?.access),
	isAdmin: Boolean(user?.profile?.is_admin),
	login,
	logout,
	refreshUser: async () => setUser(await getMe())
    }), [user, tokens, loading]);

    return <AuthContext.Provider value={value}>
	       {children}
	   </AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
