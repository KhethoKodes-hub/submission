# Contributing

This guide defines expectations for code quality and review readiness.

## Development Principles

- Keep behavior changes explicit and testable
- Prefer small, reviewable pull requests
- Preserve existing API contracts unless intentionally versioned
- Update documentation when behavior or workflow changes

## Branch and Commit Hygiene

- Branch names should describe intent (`feature/*`, `fix/*`, `chore/*`)
- Keep commits focused by concern
- Use imperative commit messages

Examples:

- `feat: add mobile safari project to playwright matrix`
- `fix: sanitize contact payload before recaptcha verification`

## Required Checks Before Opening a PR

### Backend

```bash
cd backend
npm run typecheck
npm test
```

### Frontend and UI automation

```bash
npm run test:ui
```

For browser-sensitive UI changes:

```bash
npm run test:ui:all
```

## Pull Request Checklist

- [ ] Problem statement is clear
- [ ] Scope is limited and intentional
- [ ] Tests added or updated for changed behavior
- [ ] Existing tests pass
- [ ] QA PR workflow checks passed (`Backend QA (typecheck, build, test)` and `UI Smoke (chromium)`)
- [ ] Docs updated in `docs/` and/or root `README.md`
- [ ] Screenshots or test report included for UI-impacting changes

## CI and SonarQube Policy

- PR approvals should wait for `.github/workflows/qa-pr.yml` checks to complete.
- SonarQube scan runs through `.github/workflows/sonarqube.yml` in soft-gate mode during this PoC.
- After calibration, SonarQube can be promoted to a required branch protection check.

## Security-Sensitive Areas

Take extra care when modifying:

- `backend/src/common/config/app.config.ts`
- `backend/src/contact/infrastructure/recaptcha.service.ts`
- `backend/src/contact/infrastructure/mail.service.ts`
- `backend/src/main.ts`

If these files change, include rationale in the PR description.
