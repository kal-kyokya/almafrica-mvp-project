# Almafrica Authentication MVP

A production-minded full-stack authentication application built with React + Vite, Django REST Framework, SQLite, JWT authentication, and Google OAuth-ready configuration.

Product philosophy: **Minimize user friction while maintaining security and maintainability.** People do not buy what you sell, or how you made it; they buy why you made it. This MVP therefore optimizes for fast onboarding, automatic profile creation, clear roles, and straightforward maintenance.

## Repository structure

```text
frontend/  React + Vite client
backend/   Django + DRF API
docs       Architecture, API, testing, assumptions, and trade-offs
```

## Installation

### Backend

```bash
mkdir backend
cd backend
python -m venv .venv
source .venv/bin/activate
emacs requirements.txt
pip install -r requirements.txt
django-admin startproject config .
python manage.py migrate
```

Environment variables:

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`
- `DJANGO_ALLOWED_HOSTS`
- `DB_ENGINE` and `DB_NAME` for PostgreSQL migration
- `CORS_ALLOWED_ORIGINS`
- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `EMAIL_BACKEND`
- `DEFAULT_FROM_EMAIL`

### Frontend

```bash
sudo apt update
sudo apt install -y nodejs npm
node -v; npm -v
npm create vite@latest frontend -- --template react
cd frontend
npm install
cp .env.example .env # optional
npm run dev
```

## Running

Start the backend with `python manage.py runserver` from `backend`. Start the frontend with `npm run dev` from `frontend/`.

## Configuration

Google OAuth is configured with `social-auth-app-django` settings and can be activated by supplying Google client credentials and adding the desired OAuth callback UI. Email uses Django's email backend; console email is the development default. Uploaded media is stored under `backend/media/` in development and served by Django when `DEBUG=True`.

## Testing

Run backend tests with `cd backend && python manage.py test`. Run frontend tests with `cd frontend && npm test`.

## Architecture

See `docs/architecture.md` for diagrams and flow details. The frontend uses Context API for auth state, React Router protected routes, and Axios service modules. The backend uses DRF serializers/views, dedicated permissions, Django signals for profile/email side effects, and service functions for business actions.

## Technical decisions

- React + Vite: fast development feedback with a small bundle-oriented toolchain.
- Django REST Framework: mature authentication, permissions, serialization, and admin ecosystem.
- REST instead of GraphQL: simpler contract for a small CRUD/auth MVP.
- Google OAuth: minimizes onboarding friction by reducing password fatigue.
- Context API: sufficient app-wide auth state without Redux ceremony.
- DRF permissions: centralized, testable authorization rules.
- SQLite by default: zero-friction local setup with environment-driven migration path to PostgreSQL.
- Feature branches: each capability is isolated, committed, and merged deliberately.

## Trade-offs, assumptions, limitations, future work

See `docs/tradeoffs.md` and `docs/assumptions.md`.

Known limitations: no payment integration, no refresh token rotation, no rate limiting, no password reset, no production deployment, no background workers, and no object storage.

Future improvements: Redis, Celery, Docker, CI/CD, GitHub Actions, monitoring, PostgreSQL, cloud storage, email queues, caching, and WebSockets.