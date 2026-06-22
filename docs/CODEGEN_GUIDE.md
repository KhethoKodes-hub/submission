# Codegen Guide

Use Playwright codegen to record UI flows and convert them into maintainable tests.

## 1) Start the app under test

```bash
npm run test:ui:serve
```

Target URL: `http://127.0.0.1:4173`

## 2) Launch codegen recorder

Desktop recording:

```bash
npm run test:ui:codegen
```

Mobile recording:

```bash
npm run test:ui:codegen:mobile
```

## 3) Record a useful flow

Suggested baseline flow:

1. Open homepage
2. Navigate to contact section
3. Fill form fields
4. Submit and verify success UI

## 4) Move generated code into test files

- Paste generated steps into `tests/ui/`
- Reuse helpers from `tests/ui/helpers.ts` when possible

## 5) Refine selectors and assertions

Prefer stable selectors:

- `getByRole(...)`
- `getByLabel(...)`
- stable IDs

Add explicit assertions after key interactions.

## 6) Validate in browser matrix

```bash
npm run test:ui:all
```

If the change is browser-specific, run targeted profiles first:

```bash
npm run test:ui:firefox
npm run test:ui:safari
```

## Troubleshooting

- Recorder opens but app is blank:
  - confirm `npm run test:ui:serve` is running
- Recorded selectors are brittle:
  - re-record with slower, deliberate interactions
- Mobile behavior differs from desktop:
  - record with `test:ui:codegen:mobile`
