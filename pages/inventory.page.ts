import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page Object for SauceDemo product inventory.
 */
export class InventoryPage extends BasePage {
  private readonly cartLink: Locator;
  private readonly inventoryContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.cartLink = page.locator('.shopping_cart_link');
    this.inventoryContainer = page.locator('.inventory_list');
  }

  async waitForPage(): Promise<void> {
    await this.inventoryContainer.waitFor({ state: 'visible' });
  }

  /**
   * Adds a product to cart by visible product name.
   */
  async addProductToCartByName(productName: string): Promise<void> {
    const productItem = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.locator('.inventory_item_name', { hasText: productName }) });
    await productItem.locator('button').click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartBadgeCount(): Promise<string> {
    return (await this.cartLink.locator('.shopping_cart_badge').textContent()) ?? '0';
  }

  getCartBadge() {
    return this.cartLink.locator('.shopping_cart_badge');
  }
}
