import { test, expect } from '../../fixtures/test-fixtures';
import { Helpers } from '../../utils/helpers';
import { Environment } from '../../config/environment';

test.describe('Simple Books API - Authentication', () => {
  test('POST /api-clients - should generate access token', async ({ apiClient }) => {
    const email = Helpers.generateUniqueEmail('token-test');
    const token = await apiClient.generateToken(Environment.apiClientName, email);

    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(10);
  });
});
