import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

export default function Register() {
    const [form,setForm] = useState({username: '',
				     email: '',
				     name: '',
				     password: ''});
    const [error,setError] = useState('');

    const navigate = useNavigate();

    const set = (k,v) => setForm({...form, [k]: v});

    async function submit (e) {
	e.preventDefault();

	try {
	    await register(form);

	    navigate('/login');
	} catch (err) {
	    setError(
		err.response?.data?.email?.[0] || 'Registration failed.'
	    );
	}
    }

    return (
	<main>
	    <h1>Create your account</h1>

	    <form onSubmit={submit}>
		{
		    ['username','email','name','password'].map(
			(f) => <input
				   key={f}
				   aria-label={f}
				   type={f==='password'?'password':'text'}
				   value={form[f]}
				   onChange={e=>set(f,e.target.value)}
			       />)
		}

		<button>
		    Create account
		</button>
	    </form>

	    {error &&
	     <p role="alert">
		 {error}
	     </p>}
	</main>
    );
}
