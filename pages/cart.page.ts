import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page Object for SauceDemo shopping cart.
 */
export class CartPage extends BasePage {
  private readonly checkoutButton: Locator;
  private readonly cartList: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartList = page.locator('.cart_list');
  }

  async waitForPage(): Promise<void> {
    await this.cartList.waitFor({ state: 'visible' });
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async getCartItemCount(): Promise<number> {
    return this.page.locator('.cart_item').count();
  }
}
