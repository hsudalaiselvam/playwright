import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Environment configuration — loaded from .env with production-safe defaults.
 */
export const Environment = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://simple-books-api.glitch.me',
  standardUser: process.env.STANDARD_USER || 'standard_user',
  lockedOutUser: process.env.LOCKED_OUT_USER || 'locked_out_user',
  problemUser: process.env.PROBLEM_USER || 'problem_user',
  password: process.env.PASSWORD || 'secret_sauce',
  apiClientName: process.env.API_CLIENT_NAME || 'Playwright Automation Client',
  apiClientEmail: process.env.API_CLIENT_EMAIL || 'playwright.test@example.com',
  headless: process.env.HEADLESS !== 'false',
  workers: process.env.WORKERS ? parseInt(process.env.WORKERS, 10) : 4,
  timeout: process.env.TIMEOUT ? parseInt(process.env.TIMEOUT, 10) : 30_000,
  retries: process.env.RETRIES ? parseInt(process.env.RETRIES, 10) : 1,
} as const;

export type EnvironmentConfig = typeof Environment;
