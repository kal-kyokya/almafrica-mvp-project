import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function AuthCallback() {
  const [params] = useSearchParams();

  useEffect(() => {
    const access = params.get('access');
    const refresh = params.get('refresh');
    const authError = params.get('auth_error') || params.get('error') || params.get('message');

    if (access && refresh) {
      localStorage.setItem('authTokens', JSON.stringify({ access, refresh }));
      window.location.replace('/home');
      return;
    }

    const message = authError || 'Google Sign-In could not be completed. Please use email and password sign-in.';
    window.location.replace(`/login?auth_error=${encodeURIComponent(message)}`);
  }, [params]);

  return (
    <main className="page-shell">
      <p className="status-card" role="status">Completing Google sign-in…</p>
    </main>
  );
}
