# Quickstart

This guide gets a new engineer productive quickly.

## Prerequisites

- Node.js 20+
- npm 10+
- Docker Desktop (optional)

## 1) Install dependencies

```bash
# root
npm install

# backend
cd backend
npm install
cd ..
```

## 2) Configure backend env

```bash
cd backend
cp .env.example .env
cd ..
```

## 3) Run locally without Docker

Terminal A:

```bash
cd backend
npm run start:dev
```

Terminal B:

```bash
npx serve .
```

## 4) Run with Docker

```bash
docker compose up --build
docker compose down
```

## 5) Run tests

```bash
# backend
cd backend && npm test

# root UI suite
npm run test:ui:install:all
npm run test:ui
```

## 6) Record e2e flows

```bash
npm run test:ui:serve
npm run test:ui:codegen
```

## 7) Understand CI quality gates

- Pull requests use `.github/workflows/qa-pr.yml` for:
	- backend typecheck, build, unit tests with coverage
	- Playwright smoke checks in chromium
- Main and develop use `.github/workflows/qa-main.yml` for:
	- backend QA checks
	- full Playwright browser matrix
- SonarQube analysis runs in `.github/workflows/sonarqube.yml`

Required repository secrets for SonarQube scanning:

- `SONAR_HOST_URL`
- `SONAR_TOKEN`
