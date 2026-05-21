import { test as base } from '@playwright/test';
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from '../pages';
import { APIClient } from '../utils/api-client';
import { TestHooks } from '../hooks/test-hooks';

type TestFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  apiClient: APIClient;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  apiClient: async ({ request }, use) => {
    await use(new APIClient(request));
  },
});

test.beforeEach(async ({}, testInfo) => {
  TestHooks.onTestStart(testInfo.title);
});

test.afterEach(async ({}, testInfo) => {
  await TestHooks.onTestEnd(testInfo);
});

export { expect } from '@playwright/test';
