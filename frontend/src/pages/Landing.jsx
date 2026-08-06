import { Link } from 'react-router-dom';

export default function Landing() {
    return (
	<main className="hero">
	    <h1>
		Almafrica Auth MVP
	    </h1>

	    <p>
		Minimize user friction while maintaining security and maintainability.
	    </p>

	    <Link to="/register">
		Get started
	    </Link>
	</main>
    );
}
