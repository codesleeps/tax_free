/**
 * @jest-environment node
 */
import { GET, POST } from './route';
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

describe('GET /api/profile', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return existing profile', async () => {
    const mockProfile = {
      id: '1',
      email: 'john.doe@example.com',
      display_name: 'John Doe',
      profile_image_url: null,
      home_country: 'US',
      preferred_currency: 'USD',
    };
    mockQuery.mockResolvedValueOnce([mockProfile]);

    const response = await GET(createRequest('/api/profile'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.email).toBe('john.doe@example.com');
    expect(data.display_name).toBe('John Doe');
  });

  it('should return default profile when none exists', async () => {
    mockQuery.mockResolvedValueOnce([]);

    const response = await GET(createRequest('/api/profile'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.id).toBeNull();
    expect(data.email).toBe('john.doe@example.com');
    expect(data.preferred_currency).toBe('USD');
  });

  it('should return 500 on error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB error'));

    const response = await GET(createRequest('/api/profile'));
    expect(response.status).toBe(500);
  });
});

describe('POST /api/profile', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create or update profile', async () => {
    const mockResult = {
      id: '1',
      email: 'john.doe@example.com',
      display_name: 'Updated Name',
      profile_image_url: null,
      home_country: 'JP',
      preferred_currency: 'JPY',
    };
    mockQuery.mockResolvedValueOnce([mockResult]);

    const response = await POST(createRequest('/api/profile', {
      method: 'POST',
      body: {
        display_name: 'Updated Name',
        home_country: 'JP',
        preferred_currency: 'JPY',
      },
    }));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.display_name).toBe('Updated Name');
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('ON CONFLICT'),
      expect.arrayContaining(['john.doe@example.com', 'Updated Name'])
    );
  });

  it('should handle null optional fields', async () => {
    mockQuery.mockResolvedValueOnce([{ id: '1', email: 'john.doe@example.com' }]);

    await POST(createRequest('/api/profile', {
      method: 'POST',
      body: {},
    }));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.any(String),
      expect.arrayContaining(['john.doe@example.com', null, null, null, 'USD'])
    );
  });

  it('should return 500 on error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB error'));

    const response = await POST(createRequest('/api/profile', {
      method: 'POST',
      body: { display_name: 'Test' },
    }));
    expect(response.status).toBe(500);
  });
});
