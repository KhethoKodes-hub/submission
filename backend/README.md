# Coaching with Percy Contact API

Small NestJS API for secure contact form handling.

## What it does

- Accepts contact form submissions at POST /api/contact
- Validates and sanitizes input
- Verifies reCAPTCHA v3 token server-side
- Applies request throttling
- Sends two emails through SMTP:
  - acknowledgement to the user
  - notification to the business inbox
- Renders branded HTML emails with MJML using the website color palette

## Email templates

- Templates live in src/contact/infrastructure/email-templates.ts
- MJML compiles to responsive HTML with a black, charcoal, and gold brand theme
- Each template returns both html and text for deliverability and fallback clients
- Preview generator script lives in src/scripts/preview-emails.ts

## Architecture layout

- src/common/config/app.config.ts: shared runtime configuration
- src/contact/contact.module.ts: feature module wiring
- src/contact/presentation: HTTP layer (controllers)
- src/contact/application: use-case orchestration services
- src/contact/domain: pure domain helpers (sanitization/rules)
- src/contact/infrastructure: external integrations (SMTP, reCAPTCHA, MJML templates)
- src/contact/dto: API request contracts and validation

## Local template preview

1. Run npm run preview:emails
2. Open generated files in previews:

   - acknowledgement.html
   - notification.html

3. Text fallbacks are also generated as .txt files

## Quick start

1. Copy .env.example to .env and set values.
2. Install dependencies: npm install
3. Start in dev mode: npm run start:dev
4. Build: npm run build
5. Run built app: npm start

## Unit tests

- Run once: npm test
- Watch mode: npm run test:watch
- Coverage report: npm run test:coverage

The unit suite covers controller behavior, service orchestration, payload sanitization, DTO validation, reCAPTCHA verification logic, mail orchestration, and email template generation.

## cPanel notes

- Set startup file to dist/main.js
- Ensure environment variables are defined in Node.js App settings
- Restart app after changing environment variables
