# Playwright TypeScript Automation Framework

Enterprise-grade test automation framework for **UI** and **API** testing using Playwright, TypeScript, Page Object Model (POM), custom fixtures, hooks, and Allure reporting. Fully runnable in **IntelliJ IDEA** (Ultimate / Community) and from the CLI.

## Features

| Capability | Implementation |
|------------|----------------|
| Cross-browser | Chromium, Firefox |
| Parallel execution | `fullyParallel: true` |
| Page Object Model | `pages/` |
| API + UI automation | Playwright `request` + browser |
| Allure reporting | `allure-playwright` |
| Screenshot on failure | Built-in + custom hook |
| Video on failure | `retain-on-failure` |
| Trace on failure | `retain-on-failure` |
| Retry mechanism | Configurable via `RETRIES` / CI |
| Environment config | `.env` + `config/environment.ts` |
| Utilities | Logger, Config, Helpers, TestDataLoader |
| Fixtures | Extended Playwright fixtures |
| Hooks | Global setup + per-test hooks |

## Project Structure

```
playwright-automation-framework/
├── pages/                    # Page Object Model
│   ├── base.page.ts
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── cart.page.ts
│   └── checkout.page.ts
├── tests/
│   ├── ui/                   # SauceDemo UI tests
│   │   ├── login.spec.ts
│   │   ├── cart.spec.ts
│   │   └── checkout.spec.ts
│   └── api/                  # Simple Books API tests
│       ├── books.spec.ts
│       ├── auth.spec.ts
│       └── orders.spec.ts
├── utils/
│   ├── api-client.ts         # APIClient
│   ├── config.ts             # Config utility
│   ├── logger.ts             # Logger utility
│   ├── helpers.ts
│   └── test-data-loader.ts
├── fixtures/
│   └── test-fixtures.ts
├── hooks/
│   ├── global-hooks.ts
│   └── test-hooks.ts
├── config/
│   ├── constants.ts
│   └── environment.ts
├── test-data/
├── reports/
├── screenshots/
├── allure-results/
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
├── INTELLIJ.md
└── README.md
```

## Prerequisites

- **Node.js** 18+
- **npm**
- **IntelliJ IDEA** Ultimate or Community (optional)
- **Allure CLI** (optional, for HTML reports): `npm install -g allure-commandline`

## Quick Start

```bash
cd playwright-automation-framework
npm install
npx playwright install chromium firefox
npx playwright test
```

## IntelliJ IDEA Setup

See **[INTELLIJ.md](./INTELLIJ.md)** for full IDE configuration.

1. **File → Open** → select `playwright-automation-framework`
2. Open the **Terminal** panel and run:

```bash
npm install
npx playwright install chromium firefox
```

3. Use pre-built run configurations: **Playwright - All Tests**, **Playwright - UI Tests**, **Playwright - API Tests**
4. Run a single test via gutter icons (Playwright plugin)

## Test Coverage

### UI — [SauceDemo](https://www.saucedemo.com/)

| Spec | Scenarios |
|------|-----------|
| `login.spec.ts` | Valid login, invalid login, locked user, empty credentials |
| `cart.spec.ts` | Add product to cart, cart badge |
| `checkout.spec.ts` | Full checkout flow, order completion validation |

### API — [Simple Books API](https://simple-books-api.glitch.me)

| Spec | Scenarios |
|------|-----------|
| `books.spec.ts` | GET /books |
| `auth.spec.ts` | POST /api-clients — generate token |
| `orders.spec.ts` | POST create, PATCH update, DELETE order |

## Execution Commands

```bash
npm test                  # All tests (Chrome + Firefox + API)
npm run test:ui           # UI only
npm run test:api          # API only
npm run test:chrome       # Chromium
npm run test:firefox      # Firefox
npm run test:headed       # Visible browser
npm run test:debug        # Playwright Inspector
npm run lint              # TypeScript compile check
```

## Reports

**Playwright HTML**

```bash
npx playwright show-report reports/playwright-report
```

**Allure**

```bash
npm run report:generate
npm run report
```

Raw Allure results: `allure-results/`

## Configuration (`.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_URL` | `https://www.saucedemo.com` | UI base URL |
| `API_BASE_URL` | `https://simple-books-api.glitch.me` | API base URL |
| `HEADLESS` | `true` | Browser headless mode |
| `WORKERS` | `4` | Parallel workers |
| `TIMEOUT` | `30000` | Test timeout (ms) |
| `RETRIES` | `1` | Local retry count |
| `LOG_LEVEL` | `INFO` | Set `OFF` to disable logging |

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Tests     │────▶│   Fixtures   │────▶│  Page Obj   │
│  (ui/api)   │     │  + Hooks     │     │  / APIClient│
└─────────────┘     └──────────────┘     └─────────────┘
       │                    │                    │
       └────────────────────┴────────────────────┘
                            │
                    ┌───────▼────────┐
                    │ Config / Logger │
                    │  Test Data JSON │
                    └────────────────┘
```

## CI/CD Example

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: '20'
- run: npm ci
- run: npx playwright install --with-deps chromium firefox
- run: npm test
- run: npm run report:generate
```

# Author

Sudalai Selvam

Senior Automation Tester Assignment
