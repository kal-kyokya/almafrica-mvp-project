import { useState } from 'react';
import { startPurchase } from '../services/purchase';

const bunnyStreamUrl = import.meta.env.VITE_BUNNY_STREAM_URL || 'https://iframe.mediadelivery.net/embed/603147/76fb3b05-8909-45eb-bce3-7191634dd4cb?autoplay=true&loop=true&playsinline=true';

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
          <p className="eyebrow">Almafrica: Agritech social enterprise</p>
          <h1 id="home-title">D.R. Congo is Almafrica's pilot country & primary operational hub.</h1>
          <p className="value-prop">The World Cup 2026 took place in the United States of America, where Almafrica maintains an institutional presence, with operations based in Minnesota.</p>
          <div className="hero-actions">
            <button className="primary-button hero-cta" onClick={onPurchase} disabled={isPurchasing}>
              {isPurchasing ? 'Opening checkout…' : 'Watch now'}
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
