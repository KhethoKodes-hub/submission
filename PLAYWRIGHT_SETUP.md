# Playwright E2E Test Suite with Multi-Browser Emulator Support

This project now includes a comprehensive Playwright test suite with **cross-browser**, **cross-device** emulator coverage, plus live recording workflows for rapid demo creation.

## 📦 Installation & Setup

**One-time browser install** (installs Chromium, Firefox, WebKit/Safari engines):

```bash
npm install
npm run test:ui:install:all
```

Or just install defaults (Chromium only):

```bash
npm run test:ui:install
```

## 🧪 Test Execution

### Basic (Chromium + mobile Chrome):
```bash
npm run test:ui
```

### By Browser Engine:
```bash
npm run test:ui:chromium   # Desktop Chrome + mobile Pixel 7
npm run test:ui:firefox    # Desktop Firefox
npm run test:ui:safari     # Desktop Safari (WebKit) + mobile Safari (iPhone 13)
npm run test:ui:all        # All projects (30 test runs total)
```

### Interactive / Headed Mode:
```bash
npm run test:ui:headed
```

Debug with interactive stepping:
```bash
npm run test:ui:debug
```

## 📊 Configured Browser / Emulator Projects

| Project | Engine | Device / Viewport | Notes |
|---------|--------|-------------------|-------|
| **chromium** | Chromium | Desktop (1440x1000) | Standard desktop Chrome |
| **firefox** | Firefox | Desktop (1440x1000) | Desktop Firefox |
| **webkit** | WebKit | Desktop (1440x1000) | macOS Safari engine |
| **mobile-chrome** | Chromium | Pixel 7 emulator | Google Android mobile |
| **mobile-safari** | WebKit | iPhone 13 emulator | Apple iOS mobile |

**Total: 5 projects × 3 test suites = 15 active tests per run (plus skipped mobile/desktop-only tests)**

## 🎬 Live Recording with Codegen (E2E Flair)

Record interactions live and generate test code automatically.

### 1. Start the local dev server:

```bash
npm run test:ui:serve
```

### 2. In another terminal, launch the recorder:

**Desktop Chrome recording:**
```bash
npm run test:ui:codegen
```

**Mobile iPhone 13 recording:**
```bash
npm run test:ui:codegen:mobile
```

3. **Interact** in the browser window—every click, scroll, form input is recorded
4. **Copy** the generated Playwright Test code into your test files
5. **Refine** selectors and add assertions as needed

Perfect for creating polished demo flows in minutes!

## 📝 Test Coverage

### Test Suites

- **smoke.spec.ts** — Homepage render, hero section, navigation links
- **contact-form.spec.ts** — Form validation, successful submission with mocked API/reCAPTCHA
- **interactions.spec.ts** — Mobile menu toggle, scroll-triggered nav styling

### Layout-Aware Tests

Mobile-specific tests (e.g., hamburger menu) automatically skip on desktop using `test.skip(!isMobile)`.
Desktop-specific tests (e.g., desktop nav CTA) automatically skip on mobile using `test.skip(isMobile)`.

## 📋 Test Result Reports

After any test run, view detailed HTML reports:

```bash
npm run test:ui:report
```

Reports include:
- Pass/fail timeline
- Screenshots of failed tests
- Video recordings (retained on failure)
- Full error context and traces

## 🛠️ Configuration Details

All configuration lives in **playwright.config.ts**:
- **testDir**: `./tests/ui` — test file location
- **baseURL**: `http://127.0.0.1:4173` — static server
- **timeout**: 30s per test, 5s per assertion
- **workers**: Parallel execution across all cores (CI: single worker)
- **retries**: 0 locally, 2 in CI
- **trace**: On first retry for debugging
- **screenshot/video**: On failure only

## 📦 npm Scripts Summary

```bash
npm run test:ui               # Run default projects
npm run test:ui:all          # Run all 5 projects
npm run test:ui:chromium     # Chromium only
npm run test:ui:firefox      # Firefox only
npm run test:ui:safari       # WebKit/Safari only
npm run test:ui:headed       # Run with browser UI visible
npm run test:ui:debug        # Step through tests interactively
npm run test:ui:report       # Open HTML report
npm run test:ui:install      # Install Chromium
npm run test:ui:install:all  # Install all browsers (Firefox, WebKit, Chromium)
npm run test:ui:serve        # Start local static server (port 4173)
npm run test:ui:codegen      # Record desktop flows
npm run test:ui:codegen:mobile # Record mobile (iPhone 13) flows
```

## 🎯 Key Features

✅ **5 Browser/Emulator Profiles** — Chromium, Firefox, WebKit, Pixel 7, iPhone 13  
✅ **Cross-Platform** — Desktop Chrome/Firefox/Safari + mobile Chrome/Safari  
✅ **Live Codegen** — Record flows interactively with playwright test output  
✅ **Layout-Aware Tests** — Auto-skip mobile/desktop-only scenarios  
✅ **Mocked API/reCAPTCHA** — Fully controllable form submission testing  
✅ **CI/CD Ready** — Retries, parallel workers, artifact collection  
✅ **HTML Reports** — Screenshots, videos, traces on failure  

## 🚀 Demo Workflow

1. **For quick demos** → `npm run test:ui:headed` → runs all on visible browser
2. **Recording a new flow** → `npm run test:ui:codegen` → interact in UI → copy code
3. **Quick smoke test** → `npm run test:ui` → 15 tests in ~30s
4. **Full browser coverage** → `npm run test:ui:all` → validates all 5 projects

## 📚 Dependencies

- `@playwright/test@^1.56.1` — Test runner and assertions
- `serve@^14.2.5` — Local static file server for testing

## 🔍 Notes for Future Work

- Firefox/WebKit tests currently run reliably on macOS/Linux
- Windows support for WebKit requires WSL 2 or native Windows build
- All projects skip layout-specific tests gracefully
- Codegen output uses best-practice role selectors (ARIA-aware)

---

**Happy testing & demo-building!** 🎉
