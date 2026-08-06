import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <main className="page-shell">
      <section className="card auth-card" aria-labelledby="landing-title">
        <p className="eyebrow">Jean-Paul KYOKYA presents</p>
        <h1 id="landing-title">Almafrica Auth MVP</h1>
        <p>Minimize user friction while maintaining security and maintainability.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/register">Get started</Link>
          <Link className="secondary-button" to="/login">Sign in</Link>
        </div>
      </section>
    </main>
  );
}
