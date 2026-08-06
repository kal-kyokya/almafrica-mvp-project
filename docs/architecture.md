# Architecture

```mermaid
flowchart LR
  Browser[React + Vite] -->|Axios REST + JWT| API[Django REST Framework]
  API --> Auth[Django Auth / Simple JWT / social-auth Google]
  API --> DB[(SQLite default)]
  API --> Media[Local media avatars]
  API --> Email[Django email backend]
```

The frontend separates route protection, authentication state, pages, and API services. The backend keeps serialization, permissions, view orchestration, domain services, and signals in separate modules.

## Authentication flow
Users can register with local credentials for the assessment path. JWT access tokens are stored by the frontend and attached to Axios requests. Google OAuth settings are present so an external OAuth flow can be enabled without rewritting profile, role, or permission logic.

## Role-based authorization
Profiles store `regular` and `admin` roles. DRF permissions gate administrative API endpoints, while frontend protected routes prevent non-admin navigation to the dashboard.

## Email flow
User creation emits a `post_save` signal that creates a profile and sends a welcome email through Django's configured email backend.