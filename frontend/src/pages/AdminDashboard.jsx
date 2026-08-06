import { useEffect, useState } from 'react';
import { listUsers } from '../services/api';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    listUsers()
      .then((nextUsers) => {
        if (!ignore) setUsers(nextUsers);
      })
      .catch(() => {
        if (!ignore) setError('Only administrators can view users.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Operations</p>
        <h1>Admin dashboard</h1>
        <p>Review registered users and their current access roles.</p>
      </header>
      {error && <p role="alert">{error}</p>}
      {loading && <p className="status-card" role="status">Loading users…</p>}
      {!loading && !error && (
        <ul className="user-list" aria-label="Registered users">
          {users.map((user) => (
            <li key={user.id}>
              <span>{user.email}</span>
              <span className="badge">{user.profile?.role}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
