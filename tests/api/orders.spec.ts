import { test, expect } from '../../fixtures/test-fixtures';
import { TestDataLoader } from '../../utils/test-data-loader';
import { Helpers } from '../../utils/helpers';
import { Environment } from '../../config/environment';
import { APIClient } from '../../utils/api-client';

interface ApiPayloads {
  createOrder: { customerName: string };
  updateOrder: { customerName: string };
}

const payloads = TestDataLoader.load<ApiPayloads>('api-payloads.json');

test.describe.serial('Simple Books API - Orders', () => {
  let accessToken: string;
  let orderId: string;

  test.beforeAll(async ({ request }) => {
    const api = new APIClient(request);
    accessToken = await api.generateToken(
      Environment.apiClientName,
      Helpers.generateUniqueEmail('orders-suite')
    );
  });

  test('POST /orders - should create a new order with valid token', async ({ apiClient }) => {
    const books = await apiClient.getBooks();
    const bookId = Helpers.getFirstAvailableBookId(books);

    const order = await apiClient.createOrder(accessToken, {
      bookId,
      customerName: payloads.createOrder.customerName,
    });

    expect(order.id).toBeTruthy();
    expect(order.bookId).toBe(bookId);
    expect(order.customerName).toBe(payloads.createOrder.customerName);
    orderId = order.id;
  });

  test('PATCH /orders/{id} - should update order customer name', async ({ apiClient }) => {
    const updated = await apiClient.updateOrder(
      accessToken,
      orderId,
      payloads.updateOrder.customerName
    );

    expect(updated.customerName).toBe(payloads.updateOrder.customerName);
    expect(updated.id).toBe(orderId);
  });

  test('DELETE /orders/{id} - should delete the order', async ({ apiClient }) => {
    await apiClient.deleteOrder(accessToken, orderId);
  });
});
