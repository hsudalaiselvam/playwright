import { Page, expect } from '@playwright/test';

/**
 * Reusable helper functions for UI and general test utilities.
 */
export class Helpers {
  /**
   * Waits for page URL to contain the expected fragment.
   */
  static async waitForUrlContains(page: Page, urlFragment: string): Promise<void> {
    await expect(page).toHaveURL(new RegExp(urlFragment));
  }

  /**
   * Generates a unique email for API client registration to avoid conflicts.
   */
  static generateUniqueEmail(prefix = 'playwright'): string {
    const timestamp = Date.now();
    return `${prefix}.${timestamp}@example.com`;
  }

  /**
   * Extracts numeric book ID from API book list response item.
   */
  static getFirstAvailableBookId(books: Array<{ id: number; available: boolean }>): number {
    const available = books.find((book) => book.available);
    if (!available) {
      throw new Error('No available books found for order creation');
    }
    return available.id;
  }
}
