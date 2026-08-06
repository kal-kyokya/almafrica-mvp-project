import { useState } from 'react';
import { updateProfile } from '../services/api';
import { validateAvatar } from '../utils/avatar';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
    const { user, refreshUser, logout } = useAuth();
    const [avatar,setAvatar]=useState(null);
    const [message,setMessage]=useState('');

    async function submit(e) {
	e.preventDefault();

	const data=new FormData();

	if (avatar) data.append('avatar', avatar);

	const error = validateAvatar(avatar);

	if (error) {
	    setMessage(error);
	    return;
	}

	await updateProfile(data);
	await refreshUser();

	setMessage('Profile updated.');
    }

    return (
	<main>
	    <h1>Your profile</h1>

	    <p>
		Name: {user?.name || user?.username}
	    </p>
	    <p>
		Email: {user?.email}
	    </p>
	    <p>
		Role: {user?.profile?.role}
	    </p>

	    {user?.profile?.avatar &&
	     <img
		 alt="Avatar"
		 width="96"
		 src={user.profile.avatar}
	     />}

	    <form onSubmit={submit}>
		<input
		    aria-label="Avatar"
		    type="file"
		    accept="image/png,image/jpeg,image/webp"
		    onChange={e=>setAvatar(e.target.files[0])}
		/>

		<button>
		    Save profile
		</button>
	    </form>

	    {message &&
	     <p>
		 {message}
	     </p>}

	    <button onClick={logout}>
		Sign out
	    </button>
	</main>
    );
}
