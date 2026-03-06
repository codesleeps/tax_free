/**
 * @jest-environment node
 */
import { GET } from './route';
import { NextRequest } from 'next/server';

jest.mock('@/server-lib/neon', () => ({
  sql: jest.fn(),
}));

jest.mock('@/lib/auth', () => ({
  auth: jest.fn().mockResolvedValue({ user: { email: 'john.doe@example.com', name: 'John Doe' } }),
}));

import { sql } from '@/server-lib/neon';

const mockQuery = sql as jest.MockedFunction<typeof sql>;

function createRequest(url: string, headers?: Record<string, string>): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), { headers });
}

describe('GET /api/stats', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return aggregate stats', async () => {
    mockQuery
      .mockResolvedValueOnce([{ count: 20 }])   // countries
      .mockResolvedValueOnce([{ count: 88 }])   // stores
      .mockResolvedValueOnce([{ count: 8 }])    // categories
      .mockResolvedValueOnce([{ count: 3 }])    // favorites
      .mockResolvedValueOnce([{ count: 5 }]);   // visited

    const response = await GET(createRequest('/api/stats'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.total_countries).toBe(20);
    expect(data.total_stores).toBe(88);
    expect(data.total_categories).toBe(8);
    expect(data.user_favorites).toBe(3);
    expect(data.user_visited).toBe(5);
    expect(mockQuery).toHaveBeenCalledTimes(5);
  });

  it('should default to 0 when results are empty', async () => {
    mockQuery
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([]);

    const response = await GET(createRequest('/api/stats'));
    const data = await response.json();

    expect(data.total_countries).toBe(0);
    expect(data.total_stores).toBe(0);
  });

  it('should return 500 on database error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB error'));

    const response = await GET(createRequest('/api/stats'));
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Failed to fetch stats');
  });
});
