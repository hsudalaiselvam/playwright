import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { APIConstants } from '../config/constants';
import { Config } from './config';
import { Logger } from './logger';

export interface ApiClientResponse {
  accessToken: string;
}

export interface Book {
  id: number;
  name: string;
  type: string;
  available: boolean;
}

export interface OrderPayload {
  bookId: number;
  customerName: string;
}

export interface OrderResponse {
  id: string;
  bookId: number;
  customerName: string;
  createdAt: string;
}

/**
 * APIClient — Playwright request-context wrapper for Simple Books API.
 */
export class APIClient {
  constructor(private readonly request: APIRequestContext) {}

  private get baseUrl(): string {
    return Config.apiBaseUrl;
  }

  async generateToken(clientName: string, clientEmail: string): Promise<string> {
    Logger.info('Registering API client', { clientName, clientEmail });
    const response = await this.request.post(
      `${this.baseUrl}${APIConstants.endpoints.apiClients}`,
      { data: { clientName, clientEmail } }
    );
    await this.assertStatus(response, APIConstants.statusCodes.created);
    const body = (await response.json()) as ApiClientResponse;
    Logger.info('Access token generated');
    return body.accessToken;
  }

  async getBooks(): Promise<Book[]> {
    Logger.debug('GET /books');
    const response = await this.request.get(`${this.baseUrl}${APIConstants.endpoints.books}`);
    await this.assertStatus(response, APIConstants.statusCodes.ok);
    return response.json() as Promise<Book[]>;
  }

  async createOrder(token: string, payload: OrderPayload): Promise<OrderResponse> {
    Logger.info('POST /orders', { bookId: payload.bookId });
    const response = await this.request.post(`${this.baseUrl}${APIConstants.endpoints.orders}`, {
      headers: { Authorization: `Bearer ${token}` },
      data: payload,
    });
    await this.assertStatus(response, APIConstants.statusCodes.created);
    return response.json() as Promise<OrderResponse>;
  }

  async updateOrder(
    token: string,
    orderId: string,
    customerName: string
  ): Promise<OrderResponse> {
    Logger.info('PATCH /orders/{id}', { orderId });
    const response = await this.request.patch(
      `${this.baseUrl}${APIConstants.endpoints.orderById(orderId)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        data: { customerName },
      }
    );
    await this.assertStatus(response, APIConstants.statusCodes.ok);
    return response.json() as Promise<OrderResponse>;
  }

  async deleteOrder(token: string, orderId: string): Promise<void> {
    Logger.info('DELETE /orders/{id}', { orderId });
    const response = await this.request.delete(
      `${this.baseUrl}${APIConstants.endpoints.orderById(orderId)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    await this.assertStatus(response, APIConstants.statusCodes.noContent);
  }

  private async assertStatus(response: APIResponse, expected: number): Promise<void> {
    expect(response.status(), `Expected HTTP ${expected}`).toBe(expected);
  }
}
