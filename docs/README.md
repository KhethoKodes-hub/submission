# Coaching with Percy Documentation

This folder is the engineering handbook for this repository.

## Recommended Reading Order

1. [Quickstart](./QUICKSTART.md)
2. [Architecture](./ARCHITECTURE.md)
3. [API Contract](./API_CONTRACT.md)
4. [Testing](./TESTING.md)
5. [Codegen Guide](./CODEGEN_GUIDE.md)
6. [Contributing](./CONTRIBUTING.md)
7. [Hotfix Strategy](./HOTFIX_STRATEGY.md)
8. [Branch Protection](./BRANCH_PROTECTION.md)

## What This Project Contains

- Static marketing frontend at repository root (`index.html`, `style.css`, `script.js`)
- NestJS backend in `backend/` for secure contact submissions
- Docker setup for production-like local runs
- Playwright UI suite for cross-browser and mobile emulator validation

## Fast Command Reference

### Root (frontend + Playwright)

```bash
npm install
npm run test:ui
npm run test:ui:all
npm run test:ui:codegen
```

### Backend

```bash
cd backend
npm install
npm run start:dev
npm test
```

### Docker (full stack)

```bash
docker compose up --build
docker compose down
```

## Browser and Device Matrix

| Project | Engine | Profile |
|---|---|---|
| `chromium` | Chromium | Desktop Chrome (1440x1000) |
| `firefox` | Firefox | Desktop Firefox (1440x1000) |
| `webkit` | WebKit | Desktop Safari engine (1440x1000) |
| `mobile-chrome` | Chromium | Pixel 7 emulation |
| `mobile-safari` | WebKit | iPhone 13 emulation |

## Who Uses Which Doc

- New hire engineer: start with [Quickstart](./QUICKSTART.md)
- Frontend engineer: [Codegen Guide](./CODEGEN_GUIDE.md) and [Testing](./TESTING.md)
- Backend engineer: [API Contract](./API_CONTRACT.md) and [Architecture](./ARCHITECTURE.md)
- Reviewer or tech lead: [Contributing](./CONTRIBUTING.md)

## QA and Sonar Workflows

- PR quality gate: `.github/workflows/qa-pr.yml`
- Main branch QA assurance: `.github/workflows/qa-main.yml`
- SonarQube scan pipeline: `.github/workflows/sonarqube.yml`
