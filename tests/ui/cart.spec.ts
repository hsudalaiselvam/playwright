import { test, expect } from '../../fixtures/test-fixtures';
import { TestDataLoader } from '../../utils/test-data-loader';
import { Environment } from '../../config/environment';
import { UIConstants } from '../../config/constants';

interface CheckoutData {
  productToAdd: string;
}

const checkoutData = TestDataLoader.load<CheckoutData>('checkout.json');

test.describe('SauceDemo Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(Environment.standardUser, Environment.password);
    await inventoryPage.waitForPage();
  });

  test('should add product to cart and display badge count', async ({ inventoryPage, page }) => {
    await inventoryPage.addProductToCartByName(checkoutData.productToAdd);
    await expect(inventoryPage.getCartBadge()).toHaveText('1');

    await inventoryPage.openCart();
    await expect(page).toHaveURL(new RegExp(UIConstants.routes.cart));
  });
});
