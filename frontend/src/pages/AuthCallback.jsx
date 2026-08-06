import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function AuthCallback() {
  const [params] = useSearchParams();

  useEffect(() => {
    const access = params.get('access');
    const refresh = params.get('refresh');

    if (access && refresh) {
      localStorage.setItem('authTokens', JSON.stringify({ access, refresh }));
    }

    window.location.replace('/home');
  }, [params]);

  return (
    <main className="page-shell">
      <p className="status-card" role="status">Completing Google sign-in…</p>
    </main>
  );
}
