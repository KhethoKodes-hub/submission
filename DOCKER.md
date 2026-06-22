# Docker Local Parity Guide

This setup runs the full website in containers to mimic production behavior:

- `frontend` (Nginx) serves the static website on `http://localhost:8081` by default
- `backend` (NestJS) runs on `http://localhost:3000`
- Frontend API traffic to `/api/*` is reverse-proxied to the backend container

You can override exposed host ports with environment variables:

- `FRONTEND_PORT` (default: `8081`)
- `BACKEND_PORT` (default: `3000`)

## 1) Create backend environment file

From the repository root:

```bash
cp backend/.env.docker.example backend/.env
```

Update `backend/.env` with real SMTP and reCAPTCHA values.

## 2) Build and run

From the repository root:

```bash
docker compose up --build
```

## 3) Verify

- Open `http://localhost:8081`
- Submit the contact form
- Check API health by confirming container status:

```bash
docker compose ps
```

## 4) Useful debugging commands

Tail logs:

```bash
docker compose logs -f backend frontend
```

Rebuild only backend:

```bash
docker compose build backend && docker compose up -d backend
```

Open a shell in backend container:

```bash
docker compose exec backend sh
```

Stop and remove containers:

```bash
docker compose down
```

## Notes

- The frontend image rewrites the hardcoded production API URL to `/` at build time, so browser requests stay same-origin in Docker.
- The backend container starts only after required environment variables are present in `backend/.env`.
