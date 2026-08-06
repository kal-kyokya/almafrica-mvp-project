import { api } from './api';

export async function startPurchase({ provider = 'placeholder' } = {}) {
  // Payment provider seam: replace this single API call with a checkout-session
  // creator for Stripe/Apple Pay/Google Pay/M-Pesa, then confirm completion via
  // backend webhook before granting entitlements.
  const { data } = await api.post('/api/purchases/placeholder/', { provider });
  return data;
}
