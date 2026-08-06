# Almafrica MVP

A Django + React/Vite MVP prepared for production deployment.

## Product journey

Unauthenticated visitors are sent to `/login`. Email login, account creation, and Google OAuth all redirect authenticated users to `/home`, the product home page. The home hero fills the initial viewport, embeds the Bunny Stream URL from `VITE_BUNNY_STREAM_URL`, and exposes the primary `Purchase Now` CTA.

## Purchase architecture

The frontend calls `startPurchase()` in `frontend/src/services/purchase.js`. That function is the payment-provider seam. Replace its placeholder request with a checkout-session call for Stripe, Apple Pay, Google Pay, M-Pesa, or another provider. The backend endpoint `/api/purchases/placeholder/` currently returns a handoff response; in production, add provider webhook handlers there and record completed purchases only after verified provider callbacks.

## Environment

Copy `.env.example` to `.env` and set production values. Important variables:

- `DJANGO_SECRET_KEY`: required secret, never commit the real value.
- `DJANGO_DEBUG=False`: production default.
- `DJANGO_ALLOWED_HOSTS`: comma-separated backend hosts.
- `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`: frontend origins.
- `FRONTEND_URL`: public frontend URL used for OAuth redirects.
- `VITE_API_BASE_URL`: backend origin consumed by Vite.
- `VITE_BUNNY_STREAM_URL`: Bunny Stream iframe URL with autoplay, muted, loop, and playsinline query parameters.

## Google OAuth configuration

Create a Google OAuth 2.0 Client ID in Google Cloud Console and set:

- Authorized JavaScript origin: your `FRONTEND_URL`.
- Authorized redirect URI: `https://<backend-host>/auth/complete/google-oauth2/`.
- Environment variables: `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET`.

The backend uses `social-auth-app-django` with Google OAuth2. Successful Google authentication creates a Django user if needed, mints JWT tokens, and redirects to `/auth/callback`, which stores the tokens and sends the user to `/home`.

## Local development

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r backend/requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver
cd frontend
npm ci
npm run dev
```

## Production deployment

- Use `Dockerfile` for the Django API and `frontend/Dockerfile` for the static frontend served by nginx.
- `docker-compose.yml` wires both services for deployment smoke tests.
- Static files are served with WhiteNoise; secure cookies, HSTS, CORS, CSRF, and logging are environment-driven.
- Health checks should call `GET /api/health/`.

## CI

GitHub Actions runs Django deployment checks/tests and frontend lint/test/build verification.
