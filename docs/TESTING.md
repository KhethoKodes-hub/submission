# Testing Guide

This repository has two test layers:

- Backend unit tests (Vitest)
- Frontend UI automation (Playwright)

## Backend Unit Tests

Run from `backend/`:

```bash
npm test
npm run test:watch
npm run test:coverage
```

## Playwright UI Suite

Run from repository root.

### Install browser engines

```bash
npm run test:ui:install:all
```

### Standard runs

```bash
npm run test:ui
npm run test:ui:all
npm run test:ui:firefox
npm run test:ui:safari
npm run test:ui:chromium
```

### Debug and visibility

```bash
npm run test:ui:headed
npm run test:ui:debug
```

### Reports

```bash
npm run test:ui:report
```

Generated artifacts:

- `playwright-report/`
- `test-results/`

## Browser and Device Coverage

Configured projects in `playwright.config.ts`:

- `chromium`
- `firefox`
- `webkit`
- `mobile-chrome` (Pixel 7)
- `mobile-safari` (iPhone 13)

## UI Test File Map

- `tests/ui/smoke.spec.ts`: core page rendering and navigation
- `tests/ui/contact-form.spec.ts`: validation and submit success behavior
- `tests/ui/interactions.spec.ts`: mobile menu and scroll behavior
- `tests/ui/helpers.ts`: shared test helpers and API/recaptcha mocks

## Common Failure Patterns

- Missing browser executables:
  - run `npm run test:ui:install:all`
- Port conflict on `4173`:
  - stop the process occupying the port
- Mobile-only and desktop-only scenarios:
  - some tests intentionally skip based on viewport profile

## CI Recommendations

- Keep retries enabled in CI (`process.env.CI ? 2 : 0`)
- Upload `playwright-report/` and `test-results/` as artifacts
- Run backend and UI tests in separate CI jobs for clearer failures

## CI Pipelines

### Pull request gate

Workflow: `.github/workflows/qa-pr.yml`

- `Backend QA (typecheck, build, test)`
- `UI Smoke (chromium)`

PR checks are designed for fast feedback before approval.

### Main branch assurance

Workflow: `.github/workflows/qa-main.yml`

- backend QA checks
- full Playwright matrix (`npm run test:ui:all`)

### SonarQube analysis

Workflow: `.github/workflows/sonarqube.yml`

- Generates backend coverage with `npm run test:coverage:sonar`
- Scans using `sonar-project.properties`
- Soft-gate mode: scan failures do not block merge while the team calibrates the signal
