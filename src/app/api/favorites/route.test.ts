/**
 * @jest-environment node
 */
import { GET, POST, DELETE } from './route';
import { NextRequest } from 'next/server';

jest.mock('@/server-lib/neon', () => ({
  sql: jest.fn(),
}));

jest.mock('@/lib/auth', () => ({
  auth: jest.fn().mockResolvedValue({ user: { email: 'john.doe@example.com', name: 'John Doe' } }),
}));

import { sql } from '@/server-lib/neon';

const mockQuery = sql as jest.MockedFunction<typeof sql>;

function createRequest(url: string, options?: { method?: string; body?: unknown; headers?: Record<string, string> }): NextRequest {
  const init: RequestInit = {};
  if (options?.method) init.method = options.method;
  if (options?.body) init.body = JSON.stringify(options.body);
  if (options?.headers) init.headers = options.headers;
  return new NextRequest(new URL(url, 'http://localhost:3000'), init);
}

describe('GET /api/favorites', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return user favorites', async () => {
    const mockFavorites = [
      { favorite_id: '1', id: 's1', name: 'Store A', country_code: 'FR', city: 'Paris', category: 'Luxury Fashion' },
    ];
    mockQuery.mockResolvedValueOnce(mockFavorites);

    const response = await GET(createRequest('/api/favorites'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveLength(1);
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('user_favorites'),
      ['john.doe@example.com']
    );
  });

  it('should return 500 on error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB error'));

    const response = await GET(createRequest('/api/favorites'));
    expect(response.status).toBe(500);
  });
});

describe('POST /api/favorites', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should add a favorite', async () => {
    const storeId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
    mockQuery.mockResolvedValueOnce([]); // no existing
    mockQuery.mockResolvedValueOnce([{ id: 'f1', user_email: 'john.doe@example.com', store_id: storeId }]);

    const response = await POST(createRequest('/api/favorites', {
      method: 'POST',
      body: { store_id: storeId },
    }));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.store_id).toBe(storeId);
    expect(mockQuery).toHaveBeenCalledTimes(2);
  });

  it('should return message if already favorited', async () => {
    const storeId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
    mockQuery.mockResolvedValueOnce([{ id: 'existing' }]);

    const response = await POST(createRequest('/api/favorites', {
      method: 'POST',
      body: { store_id: storeId },
    }));
    const data = await response.json();

    expect(data.message).toBe('Already favorited');
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it('should return 400 if store_id is missing', async () => {
    const response = await POST(createRequest('/api/favorites', {
      method: 'POST',
      body: {},
    }));

    expect(response.status).toBe(400);
  });

  it('should return 400 if store_id is not a valid UUID', async () => {
    const response = await POST(createRequest('/api/favorites', {
      method: 'POST',
      body: { store_id: 'invalid-id' },
    }));

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error).toContain('Invalid store ID format');
  });
});

describe('DELETE /api/favorites', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should remove a favorite', async () => {
    mockQuery.mockResolvedValueOnce([]);

    const response = await DELETE(createRequest('/api/favorites?store_id=s1', { method: 'DELETE' }));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.message).toBe('Favorite removed');
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('DELETE'),
      ['john.doe@example.com', 's1']
    );
  });

  it('should return 400 if store_id is missing', async () => {
    const response = await DELETE(createRequest('/api/favorites', { method: 'DELETE' }));

    expect(response.status).toBe(400);
  });
});
