import { useState } from 'react';
import { updateProfile } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { validateAvatar } from '../utils';

export default function Profile() {
  const { user, refreshUser, logout } = useAuth();
  const [avatar, setAvatar] = useState(null);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const error = validateAvatar(avatar);

    if (error) {
      setMessage(error);
      return;
    }

    const data = new FormData();
    if (avatar) data.append('avatar', avatar);
    setIsSaving(true);

    try {
      await updateProfile(data);
      await refreshUser();
      setMessage('Profile updated.');
    } catch {
      setMessage('We could not update your profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Account settings</p>
        <h1>Your profile</h1>
      </header>
      <div className="profile-grid">
        <section className="card auth-card" aria-labelledby="profile-details-title">
          <h2 id="profile-details-title">Profile details</h2>
          {user?.profile?.avatar && <img className="avatar" alt="Your avatar" src={user.profile.avatar} />}
          <dl className="definition-list">
            <div><dt>Name</dt><dd>{user?.name || user?.username}</dd></div>
            <div><dt>Email</dt><dd>{user?.email}</dd></div>
            <div><dt>Role</dt><dd>{user?.profile?.role}</dd></div>
          </dl>
        </section>
        <section className="card auth-card" aria-labelledby="profile-form-title">
          <h2 id="profile-form-title">Update avatar</h2>
          <form className="form-stack" onSubmit={submit}>
            <label>
              <span className="label-text">Avatar image</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setAvatar(e.target.files[0])} />
            </label>
            <button className="primary-button" disabled={isSaving}>{isSaving ? 'Saving…' : 'Save profile'}</button>
          </form>
          {message && <p className={message.includes('updated') ? 'success' : 'error'} role="status">{message}</p>}
          <button className="secondary-button" onClick={logout}>Sign out</button>
        </section>
      </div>
    </main>
  );
}
