# Trade-offs

## Google OAuth complexity
Google OAuth is configured through `social-auth-app-django`, but local username/password JWT authentication is kept for deterministic review and testing. In production, the same profile and permission layers remain unchanged while Google becomes the primary identity provider.

## SQLite vs PostgreSQL
SQLite keeps setup fast for a take-home assessment. The database engine and name are environment-driven, so PostgreSQL migration mostly requires dependency, DSN, and deployment changes.

## Synchronous vs asynchronous email
Welcome email is sent from a Django signal using the configured email backend. This synchronous because the assessment does include Redis, Celery, or worker orchestration. Production should move email delivery to Celery/RQ with retry and dead-letter behavior.

## Avatar storage
Uploaded avatars are stored in Django media locally. That is simple and inspectable; production should use object storage such as S3 with signed URLs and lifecycle policies.

## JWT expiration
JWT lifetimes are intentionally short by the default. Refresh token rotation is omitted to keep the MVP focused and is listed as a known limitation.
