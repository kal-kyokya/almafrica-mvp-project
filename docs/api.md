# API Reference

Base URL: `/api/`.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register/` | Public | Creation username/password account and trigger profile creation. |
| POST | `/auth/token/` | Public | Obtain JWT access and refresh tokens. |
| POST | `/auth/token/refresh/` | Public | Refresh access token. |
| GET | `/me/` | User | Return current user and profile. |
| GET/PATCH | `/profile/` | User | Retrieve or update current user's profile and avatar. |
| GET | `/admin/users/` | Admin | List users. |
| GET | `/admin/users/:id` | Admin | View a user profile. |

Avatar uploads accept JPEG, PNG, or WEBP files up to 2MB (i.e. Images).