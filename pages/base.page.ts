import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

/**
 * BasePage — shared navigation, locator helpers, and wait utilities for all POM pages.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = '/'): Promise<void> {
    Logger.debug(`Navigating to ${path}`);
    await this.page.goto(path);
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected getByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async waitForUrl(urlPattern: RegExp | string): Promise<void> {
    await expect(this.page).toHaveURL(urlPattern);
  }

  async waitForVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }
}
