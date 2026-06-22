# Architecture

This project is a static frontend plus a NestJS API with a secure contact submission flow.

## System Topology

```mermaid
flowchart LR
  U[Browser User] --> F[Static Frontend\nindex.html + script.js]
  F -->|POST /api/contact| N[Nginx Reverse Proxy]
  N -->|/api/*| B[NestJS API]
  B --> R[Google reCAPTCHA Verify]
  B --> M[SMTP Provider]
```

## Runtime Modes

### Local without Docker

- Frontend served from repository root
- Backend served from `backend/src/main.ts`
- Client posts to `API_BASE_URL + /api/contact`

### Docker mode

- `frontend` container serves static files through Nginx
- `backend` container runs NestJS on port `3000`
- Nginx proxies `/api/*` to `http://backend:3000/api/`

Reference files:

- `docker-compose.yml`
- `docker/nginx/default.conf`

## Backend Request Path

1. `POST /api/contact`
2. Controller delegates to service
3. Payload is sanitized and honeypot checked
4. reCAPTCHA token is verified
5. Acknowledgement and notification emails are sent
6. JSON success response is returned

Primary implementation files:

- `backend/src/main.ts`
- `backend/src/app.module.ts`
- `backend/src/contact/presentation/contact.controller.ts`
- `backend/src/contact/application/contact.service.ts`
- `backend/src/contact/domain/sanitize.ts`
- `backend/src/contact/infrastructure/recaptcha.service.ts`
- `backend/src/contact/infrastructure/mail.service.ts`

## Security and Reliability Controls

- Global route prefix: `api`
- CORS restricted to configured origins (`ALLOWED_ORIGIN`)
- Helmet security headers
- ValidationPipe with whitelist and non-whitelisted rejection
- Body size limit: `25kb`
- Request throttling via `ThrottlerGuard`
- Honeypot field (`companyWebsite`) bot filtering
- Server-side reCAPTCHA verification

## Frontend Contact Flow

In `script.js`, the contact flow includes:

- Input normalization and client-side validation
- Honeypot handling
- Dynamic reCAPTCHA script loading
- `fetch` call to `/api/contact` with timeout handling
- User-facing status messages for success and failure

## Testing Architecture

- UI tests: Playwright (`tests/ui/`)
- API unit tests: Vitest (`backend/src/**/*.spec.ts`)
- Browser matrix configured in `playwright.config.ts`
