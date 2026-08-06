import { useState } from 'react';
import { startPurchase } from '../services/purchase';

const bunnyStreamUrl = import.meta.env.VITE_BUNNY_STREAM_URL || 'https://iframe.mediadelivery.net/embed/000000/00000000-0000-0000-0000-000000000000?autoplay=true&muted=true&loop=true&playsinline=true';

export default function Home() {
  const [status, setStatus] = useState('');
  const [isPurchasing, setIsPurchasing] = useState(false);

  async function onPurchase() {
    setStatus('Starting secure checkout…');
    setIsPurchasing(true);

    try {
      const result = await startPurchase();
      setStatus(result.message);
    } catch {
      setStatus('We could not start checkout. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  }

  return (
    <main className="home-page">
      <section className="product-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Almafrica learning marketplace</p>
          <h1 id="home-title">Unlock African excellence with a trusted path from discovery to payment.</h1>
          <p className="value-prop">Almafrica gives learners a polished, secure place to explore premium education, preview the experience, and move into checkout with confidence.</p>
          <div className="hero-actions">
            <button className="primary-button hero-cta" onClick={onPurchase} disabled={isPurchasing}>
              {isPurchasing ? 'Opening checkout…' : 'Purchase now'}
            </button>
          </div>
          {status && <p className="purchase-status" role="status">{status}</p>}
        </div>
        <div className="video-shell" aria-label="Almafrica product video">
          <iframe title="Almafrica product story" src={bunnyStreamUrl} loading="eager" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </div>
      </section>
    </main>
  );
}
