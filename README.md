# Coaching with Percy Website

Marketing website and secure contact API for Coaching with Percy.

## Project Overview

This repository contains:

- A static frontend website at the repository root (`index.html`, `style.css`, `script.js`)
- A NestJS backend API in `backend/` for contact form submission, validation, reCAPTCHA verification, throttling, and SMTP email delivery
- Docker configuration to run both services together in a production-like local environment

## Repository Structure

- `index.html`: main website page and contact form markup
- `style.css`: site styling
- `script.js`: frontend interactions and contact form submission logic
- `backend/`: NestJS API project
- `docker-compose.yml`: local multi-service container orchestration
- `Dockerfile.frontend`: Nginx image for static frontend + API reverse proxy
- `docker/nginx/default.conf`: Nginx routing and `/api` proxy rules
- `DOCKER.md`: focused Docker workflow and debugging commands

## Contact Flow

1. User submits contact form from frontend.
2. Frontend posts to `/api/contact`.
3. Nginx forwards `/api/*` to backend container.
4. Backend validates input and reCAPTCHA token.
5. Backend sends acknowledgement + notification emails over SMTP.

## Local Development (Without Docker)

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

Backend runs on `http://localhost:3000` (when `PORT=3000`).

### Frontend

Serve the repository root with any static file server, for example:

```bash
npx serve .
```

Open the served URL in your browser.

## Local Production-Like Testing (Docker)

Recommended for parity with deployment behavior.

```bash
docker compose up --build
```

Default endpoints:

- Frontend: `http://localhost:8081`
- Backend: `http://localhost:3000`

To stop:

```bash
docker compose down
```

For detailed Docker setup, env handling, and troubleshooting, see `DOCKER.md`.

## UI Automation Demo (Playwright)

This repository includes Playwright browser tests for demonstration purposes.

What is covered:

- Homepage render and key section visibility
- Navigation behavior (desktop anchor scroll)
- Mobile menu open/close interaction
- Contact form client-side validation state
- Contact form successful submit UX (with reCAPTCHA and API mocked in test)

Run from repository root:

```bash
npm install
npm run test:ui:install
```

Install all Playwright browsers (Chromium, Firefox, WebKit/Safari engine):

```bash
npm run test:ui:install:all
```

Headless run:

```bash
npm run test:ui
```

Run by browser/emulator profile:

```bash
npm run test:ui:chromium
npm run test:ui:firefox
npm run test:ui:safari
```

Configured profiles include:

- Desktop Chrome (Chromium)
- Desktop Firefox
- Desktop Safari engine (WebKit)
- Pixel 7 emulator profile (mobile Chrome)
- iPhone 13 emulator profile (mobile Safari)

Headed demo run (best for live walkthroughs):

```bash
npm run test:ui:headed
```

Open Playwright HTML report:

```bash
npm run test:ui:report
```

## Playwright Codegen (Record E2E Flows)

For quick "codegen magic" while creating demo flows:

1. Start local static server:

```bash
npm run test:ui:serve
```

2. In a second terminal, launch recorder:

```bash
npm run test:ui:codegen
```

Mobile recording profile (iPhone 13 emulation):

```bash
npm run test:ui:codegen:mobile
```

Codegen outputs Playwright Test style selectors and steps that you can paste into `tests/ui/*.spec.ts` and refine with assertions.

Notes:

- Tests run against a local static server started automatically by Playwright.
- Backend and Docker are not required for this demo suite.
- If port `4173` is already in use, stop the conflicting process and re-run.

## Environment Variables

- Backend environment variables are defined in `backend/.env.example`.
- Docker-specific starter values are in `backend/.env.docker.example`.
- Active local values should be placed in `backend/.env` (gitignored).

## Additional Documentation

- Documentation hub: `docs/README.md`
- Backend details: `backend/README.md`
- Docker guide: `DOCKER.md`
