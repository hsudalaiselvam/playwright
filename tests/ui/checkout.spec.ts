import { test, expect } from '../../fixtures/test-fixtures';
import { UIConstants } from '../../config/constants';
import { TestDataLoader } from '../../utils/test-data-loader';
import { Environment } from '../../config/environment';

interface CheckoutData {
  customerInfo: { firstName: string; lastName: string; postalCode: string };
  productToAdd: string;
}

const checkoutData = TestDataLoader.load<CheckoutData>('checkout.json');

test.describe('SauceDemo Checkout Flow', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(Environment.standardUser, Environment.password);
    await inventoryPage.waitForPage();
  });

  test('should complete checkout for one product', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // Add one product to cart
    await inventoryPage.addProductToCartByName(checkoutData.productToAdd);
    await expect(inventoryPage.getCartBadge()).toHaveText('1');

    // Open cart and proceed to checkout
    await inventoryPage.openCart();
    await cartPage.waitForPage();
    expect(await cartPage.getCartItemCount()).toBe(1);
    await cartPage.proceedToCheckout();

    // Fill customer info and finish order
    await checkoutPage.fillCustomerInfo(checkoutData.customerInfo);
    await checkoutPage.finishOrder();

    const message = await checkoutPage.getCompletionMessage();
    expect(message).toBe(UIConstants.messages.checkoutCompleteHeader);
    await expect(page).toHaveURL(new RegExp(UIConstants.routes.checkoutComplete));
  });
});
