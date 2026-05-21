import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const headless = process.env.HEADLESS !== 'false';
const workers = process.env.WORKERS ? parseInt(process.env.WORKERS, 10) : undefined;
const timeout = process.env.TIMEOUT ? parseInt(process.env.TIMEOUT, 10) : 30_000;
const retries = process.env.RETRIES ? parseInt(process.env.RETRIES, 10) : 1;

export default defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./hooks/global-hooks'),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : retries,
  workers: process.env.CI ? 2 : workers,
  timeout,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
    [
      'allure-playwright',
      {
        detail: true,
        outputFolder: 'allure-results',
        suiteTitle: false,
      },
    ],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    headless,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: /tests\/api\//,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testIgnore: /tests\/api\//,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.ts/,
      use: {
        baseURL: process.env.API_BASE_URL || 'https://simple-books-api.glitch.me',
      },
    },
  ],
  outputDir: 'test-results',
});
