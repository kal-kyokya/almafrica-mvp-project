import { useEffect, useState } from 'react';
import { listUsers } from '../services/api';

export default function AdminDashboard() {
    const [users,setUsers] = useState([]);
    const [error,setError] = useState('');

    useEffect(() => {
	listUsers()
	    .then(setUsers)
	    .catch(() => setError(
		'Only administrators can view users.'
	    ));
    },[]);

    return (
	<main>
	    <h1>
		Admin dashboard
	    </h1>

	    {error && <p role="alert">
			  {error}
		      </p>
	    }

	    <ul>
		{users.map(
		    (user) => <li key={user.id}>
				  {user.email} — {user.profile?.role}
			      </li>
		)}
	    </ul>
	</main>
    );
}
