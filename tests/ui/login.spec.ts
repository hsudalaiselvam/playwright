import { test, expect } from '../../fixtures/test-fixtures';
import { UIConstants } from '../../config/constants';
import { TestDataLoader } from '../../utils/test-data-loader';
import { Environment } from '../../config/environment';

interface UsersData {
  validUser: { username: string; password: string };
  lockedOutUser: { username: string; password: string };
  invalidUser: { username: string; password: string };
  emptyCredentials: { username: string; password: string };
}

const users = TestDataLoader.load<UsersData>('users.json');

test.describe('SauceDemo Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('should login successfully with valid credentials', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(users.validUser.username, users.validUser.password);
    await inventoryPage.waitForPage();
    await expect(page).toHaveURL(new RegExp(UIConstants.routes.inventory));
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(UIConstants.messages.lockedOutError);
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(UIConstants.messages.invalidCredentials);
  });

  test('should show error when username is empty', async ({ loginPage }) => {
    await loginPage.login('', users.validUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(UIConstants.messages.requiredUsername);
  });

  test('should show error when password is empty', async ({ loginPage }) => {
    await loginPage.login(users.validUser.username, '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain(UIConstants.messages.requiredPassword);
  });

  test('should login using environment config credentials', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(Environment.standardUser, Environment.password);
    await inventoryPage.waitForPage();
    await expect(page).toHaveURL(new RegExp(UIConstants.routes.inventory));
  });
});
