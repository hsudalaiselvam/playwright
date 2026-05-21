# IntelliJ IDEA Setup Guide

This framework is **TypeScript + Playwright** and runs natively in **IntelliJ IDEA** (Ultimate recommended) or **WebStorm** without rewriting tests to Java.

## Prerequisites

| Tool | Version |
|------|---------|
| IntelliJ IDEA Ultimate / WebStorm | 2023.2+ |
| Node.js | 18+ |
| JDK | 17+ (IntelliJ internal tooling) |

## Step 1 — Open the project

1. Launch **IntelliJ IDEA**.
2. **File → Open** → select the `playwright-automation-framework` folder.
3. Choose **Open as Project** (not “Attach”).
4. Trust the project if prompted.

IntelliJ reads:

- `playwright-automation-framework.iml` — module & source roots
- `.idea/modules.xml` — module registration
- `.idea/runConfigurations/` — pre-built run configs

## Step 2 — Enable plugins

**Settings → Plugins** → install & enable:

- **Node.js** (bundled)
- **JavaScript and TypeScript** (bundled)
- **Playwright** (JetBrains / Microsoft — for gutter icons & test explorer)

Restart IDE after installing Playwright plugin.

## Step 3 — Configure Node.js

1. **Settings → Languages & Frameworks → Node.js**
2. Set **Node interpreter** to your installed Node (e.g. `C:\Program Files\nodejs\node.exe`).
3. Enable **Coding assistance for Node.js**.
4. Click **Apply**.

## Step 4 — TypeScript

1. **Settings → Languages & Frameworks → TypeScript**
2. **TypeScript** = bundled or project version from `node_modules/typescript`.
3. Check **TypeScript language service**.
4. Use config file: `tsconfig.json`.

## Step 5 — Install dependencies

**Option A — Terminal (bottom panel)**

```bash
npm install
npx playwright install chromium firefox
```

**Option B — Run configuration**

1. Top toolbar → run config dropdown → **NPM - Install Dependencies**
2. Click **Run**

Then run in terminal:

```bash
npx playwright install chromium firefox
```

## Step 6 — Environment file

Copy `.env.example` to `.env` if missing. IntelliJ terminal and npm run configs load it via `dotenv` in `playwright.config.ts`.

## Pre-configured run configurations

Open the run configuration dropdown (top-right):

| Configuration | npm script | Purpose |
|---------------|------------|---------|
| **Playwright - All Tests** | `test` | Full suite (Chrome + Firefox + API) |
| **Playwright - UI Tests** | `test:ui` | SauceDemo UI only |
| **Playwright - API Tests** | `test:api` | Simple Books API only |
| **Playwright - Chrome** | `test:chrome` | Chromium project |
| **Playwright - Firefox** | `test:firefox` | Firefox project |
| **Playwright - Headed** | `test:headed` | Visible browser |
| **Playwright - Debug** | `test:debug` | Playwright Inspector |
| **Allure - Generate Report** | `report:generate` | Allure HTML |
| **TypeScript - Compile Check** | `lint` | `tsc --noEmit` |
| **NPM - Install Dependencies** | `install` | `npm install` |

Click the green **Run** button or **Shift+F10**.

## Run a single test from the editor

With the **Playwright** plugin:

1. Open `tests/ui/login.spec.ts`.
2. Click the green gutter icon next to a `test(...)` block.
3. Choose **Run** or **Debug**.

## Debug tests

1. Set breakpoints in page objects or specs.
2. Use **Playwright - Debug** run config, or gutter **Debug**.
3. Playwright Inspector opens for step-through.

## Project structure in IntelliJ

| Folder | Marked as | Purpose |
|--------|-----------|---------|
| `tests/` | Test Sources (green) | Spec files |
| `pages/` | Sources | Page Object Model |
| `utils/`, `config/`, `fixtures/` | Sources | Framework code |
| `node_modules/` | Excluded | Dependencies |
| `reports/`, `test-results/` | Excluded | Artifacts |

## View reports

- **Playwright HTML**: Run tests → terminal suggests `npx playwright show-report`
- **Allure**: Run **Allure - Generate Report**, then open `reports/allure-report/index.html` in browser (raw results in `allure-results/`)

## Troubleshooting

| Issue | Fix |
|-------|-----|
| No gutter run icons | Install Playwright plugin; reopen project |
| `Cannot find module '@playwright/test'` | Run **NPM - Install Dependencies** |
| Browser not found | `npx playwright install chromium firefox` |
| Wrong Node version | **Settings → Node.js** → select Node 18+ |
| Path alias errors | Ensure `tsconfig.json` + `jsconfig.json` are detected |
| Run configs missing | **File → Invalidate Caches → Restart** |

## IntelliJ vs Java conversion?

This project stays **TypeScript** because:

- Playwright’s first-class support is Node/TS
- Assignment requirements map directly to Playwright Test + POM
- Same code runs in CLI, CI, and IntelliJ

A Java + Selenium rewrite would be a different framework, not a conversion of this repo.

## Recommended workflow

1. Open project in IntelliJ.
2. `npm install` + install browsers.
3. Edit tests / page objects with TypeScript completion.
4. Run **Playwright - UI Tests** or single test from gutter.
5. Generate Allure report after a run.
