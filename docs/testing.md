# Testing

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py test
```

Backend tests cover registration, duplicate account handling, automatic profile creation, welcome email, role permissions, and avatar validation.

## Frontend

```bash
cd frontend
npm install
npm test
```

Frontend tests focus on protected routing and can be expanded around the authentication context and API service mocks.
