import { Environment } from '../config/environment';

/**
 * Config utility — single entry point for framework runtime settings.
 */
export class Config {
  static get baseUrl(): string {
    return Environment.baseUrl;
  }

  static get apiBaseUrl(): string {
    return Environment.apiBaseUrl;
  }

  static get standardUser(): string {
    return Environment.standardUser;
  }

  static get password(): string {
    return Environment.password;
  }

  static get headless(): boolean {
    return Environment.headless;
  }

  static get workers(): number {
    return Environment.workers;
  }

  static get timeout(): number {
    return Environment.timeout;
  }

  static get retries(): number {
    return Environment.retries;
  }

  static get isCI(): boolean {
    return !!process.env.CI;
  }

  static get screenshotsDir(): string {
    return 'screenshots';
  }

  static get allureResultsDir(): string {
    return 'allure-results';
  }
}
