# Almafrica MVP

#### <i>Official Link [Almafrica by Jean-Paul KYOKYA](https://almafrica.kalkyokya.tech)</i>

A Django + React/Vite MVP prepared to demonstrate end-to-end product functionality without requiring third-party infrastructure during assessment.

## Demo Configuration

This project intentionally favors demonstrability over external infrastructure while preserving production-ready seams. An evaluator can clone the repository, install dependencies, run the backend and frontend, and demonstrate account creation, authentication, logout, persisted JWT sessions, profile updates, profile-image uploads, welcome email generation, and admin/regular-user separation without configuring Google OAuth, SMTP, or cloud storage.

Optional providers are treated as replaceable infrastructure:

- If Google OAuth credentials are present, Google Sign-In uses `social-auth-app-django` normally.
- If Google OAuth credentials are missing, the API reports that Google Sign-In is unavailable and the UI shows a clear local-auth fallback message instead of a broken button.
- If SMTP is not configured, Django uses the console email backend, so registration still triggers a welcome email in the development console.
- Uploaded avatars are stored with Django's local file storage under `MEDIA_ROOT`; the storage backend is configured through settings so S3, Bunny Storage, Cloudinary, or another provider can replace it later.

## Implemented features

- **Account creation:** local username/email/password registration is available at `/api/auth/register/`.
- **Authentication:** JWT login, refresh, logout-on-client, and persisted sessions are available locally.
- **User profile:** authenticated users can fetch `/api/me/` and update `/api/profile/`.
- **Profile image:** avatar uploads are validated and stored locally in Django media storage.
- **Welcome email:** successful registration sends a welcome email through the configured Django email backend; the default backend prints to the console.
- **Roles:** regular users and admins are separated with the `Profile.role` model and DRF permissions on admin endpoints.
- **Google OAuth readiness:** OAuth URLs and pipeline are wired for production credentials, while local demo fallback endpoints keep the application usable when credentials are absent.

## Product journey

Unauthenticated visitors are sent to `/login`. Email login, account creation, and configured Google OAuth all redirect authenticated users to `/home`, the product home page. The home hero fills the initial viewport, embeds the Bunny Stream URL from `VITE_BUNNY_STREAM_URL`, and exposes the primary `Purchase Now` CTA.

## Purchase architecture

The frontend calls `startPurchase()` in `frontend/src/services/purchase.js`. That function is the payment-provider seam. Replace its placeholder request with a checkout-session call for Stripe, Apple Pay, Google Pay, M-Pesa, or another provider. The backend endpoint `/api/purchases/placeholder/` currently returns a handoff response; in production, add provider webhook handlers there and record completed purchases only after verified provider callbacks.

## Environment

Every optional integration has safe local defaults. Important variables:

- `DJANGO_SECRET_KEY`: Django signing key; a development-only fallback is provided for local demos.
- `DJANGO_DEBUG`: defaults to `True` for local demos.
- `DJANGO_ALLOWED_HOSTS`: defaults to `localhost,127.0.0.1`.
- `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`: default to `http://localhost:5173`.
- `FRONTEND_URL`: defaults to `http://localhost:5173` and is used for OAuth token handoff redirects.
- `VITE_API_BASE_URL`: backend API origin consumed by Vite; defaults in the frontend to `http://localhost:8000/api`.
- `VITE_BUNNY_STREAM_URL`: optional Bunny Stream iframe URL.
- `EMAIL_BACKEND`: defaults to `django.core.mail.backends.console.EmailBackend`.
- `DEFAULT_FROM_EMAIL`: defaults to `Almafrica <no-reply@almafrica.local>`.
- `DJANGO_MEDIA_ROOT`: defaults to `backend/media`.
- `DJANGO_FILE_STORAGE`: defaults to `django.core.files.storage.FileSystemStorage`.
- `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET`: optional; when missing, local email/password auth remains fully available.

## Google OAuth configuration

Create a Google OAuth 2.0 Client ID in Google Cloud Console and set:

- Authorized JavaScript origin: your `FRONTEND_URL`.
- Authorized redirect URI: `https://<backend-host>/auth/complete/google-oauth2/`.
- Environment variables: `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET`.

When both variables are set, the frontend auth-provider check marks Google Sign-In as available and links users to `/auth/login/google-oauth2/`. The backend uses `social-auth-app-django`; successful Google authentication creates or associates a Django user, mints JWT tokens in the social-auth pipeline, and redirects to `/auth/callback`, where the frontend stores the tokens and sends the user to `/home`.

## SMTP configuration

No SMTP provider is needed for demo usage. By default, registration prints the welcome email to the Django development console.

To enable SMTP later, set only Django email settings, for example:

```bash
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-user
EMAIL_HOST_PASSWORD=your-password
EMAIL_USE_TLS=True
DEFAULT_FROM_EMAIL="Almafrica <no-reply@example.com>"
```

Welcome email delivery is isolated in `accounts.services.send_welcome_email()`. If an optional email provider is unavailable, registration still succeeds and the failure is logged.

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

Then open `http://localhost:5173`. Without OAuth credentials, use the local registration and login forms.

## Production deployment

- Use `Dockerfile` for the Django API and `frontend/Dockerfile` for the static frontend served by nginx.
- `docker-compose.yml` wires both services for deployment smoke tests.
- Static files and media storage should be configured according to the target platform.
- Secure cookies, HSTS, CORS, CSRF, logging, OAuth, SMTP, and cloud storage are environment-driven.
- Health checks should call `GET /api/health/` if the API app is mounted by the deployment target.

## Why these trade-offs were made

The assignment evaluates engineering ability, architecture, and technical decision-making rather than operation of external SaaS accounts. Local/demo implementations make every required feature visible to an evaluator immediately, while the code keeps clean provider boundaries so production integrations can be enabled later through environment variables and settings changes instead of rewrites.

## CI

GitHub Actions runs Django deployment checks/tests and frontend lint/test/build verification.
