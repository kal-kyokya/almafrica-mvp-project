import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    async function submit(e) {
	e.preventDefault();
	setError('');

	try {
	    await login(username,password);

	    navigate('/profile');
	} catch {
	    setError('Invalid credentials.');
	}
    }

    return (
	<main>
	    <h1>Welcome back</h1>

	    <p>
		Google SSO is configuration-ready; JWT login is available for local assessment.
	    </p>

	    <form onSubmit={submit}>
		<input
		    aria-label="Username"
		    value={username}
		    onChange={e=>setUsername(e.target.value)}
		/>
		<input
		    aria-label="Password"
		    type="password"
		    value={password}
		    onChange={e=>setPassword(e.target.value)}
		/>

		<button>
		    Sign in
		</button>
	    </form>

	    {error &&
	     <p role="alert">
		 {error}
	     </p>
	    }

	    <Link to="/register">
		Create account
	    </Link>
	</main>
    );
}
