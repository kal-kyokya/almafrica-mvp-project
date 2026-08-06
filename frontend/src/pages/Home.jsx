import { useState } from 'react';
import { startPurchase } from '../services/purchase';

const bunnyStreamUrl = import.meta.env.VITE_BUNNY_STREAM_URL || 'https://iframe.mediadelivery.net/embed/000000/00000000-0000-0000-0000-000000000000?autoplay=true&muted=true&loop=true&playsinline=true';

export default function Home() {
  const [status, setStatus] = useState('');
  const onPurchase = async () => { setStatus('Starting secure checkout…'); try { const result = await startPurchase(); setStatus(result.message); } catch { setStatus('We could not start checkout. Please try again.'); } };
  return <main className="home-page"><section className="product-hero"><div className="hero-copy"><p className="eyebrow">Almafrica</p><h1>Learn, purchase, and unlock African excellence in one trusted experience.</h1><p className="value-prop">A frictionless education marketplace where learners move from discovery to payment with confidence.</p><button className="primary-button hero-cta" onClick={onPurchase}>Purchase Now</button>{status && <p className="purchase-status" role="status">{status}</p>}</div><div className="video-shell"><iframe title="Almafrica product story" src={bunnyStreamUrl} loading="eager" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div></section></main>;
}
