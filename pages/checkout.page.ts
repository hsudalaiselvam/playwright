import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export interface CheckoutCustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Page Object for SauceDemo checkout flow (info, overview, complete).
 */
export class CheckoutPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly completeHeader: Locator;
  private readonly cartItem: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.locator('.complete-header');
    this.cartItem = page.locator('.cart_item');
  }

  async fillCustomerInfo(info: CheckoutCustomerInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async getCompletionMessage(): Promise<string> {
    await this.waitForVisible(this.completeHeader);
    return (await this.completeHeader.textContent()) ?? '';
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItem.count();
  }
}
