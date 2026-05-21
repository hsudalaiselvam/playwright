import { test, expect } from '../../fixtures/test-fixtures';

test.describe('Simple Books API - Books', () => {
  test('GET /books - should return list of books', async ({ apiClient }) => {
    const books = await apiClient.getBooks();

    expect(Array.isArray(books)).toBe(true);
    expect(books.length).toBeGreaterThan(0);

    const firstBook = books[0];
    expect(firstBook).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      type: expect.any(String),
      available: expect.any(Boolean),
    });
  });
});
