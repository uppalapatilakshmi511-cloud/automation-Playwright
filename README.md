# Playwright Automation

Simple Playwright TypeScript tests for browser UI and API testing.

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Set `ENVIRONMENT` and the matching `DEV`, `QA`, `UAT`, or `PROD` URL variables
in `.env`. Do not commit `.env`.

## Run tests

```powershell
npm test
npm run test:ui
npm run test:api
npm run smoke
npm run regression
npm run typecheck
npx playwright test tests/ui/dropdown-concepts/dropdownConcepts.spec.ts --project=chromium
```

Reports are written to `playwright-report/`.
