/**
 * @jest-environment node
 */
import { GET } from './route';
import { NextRequest } from 'next/server';

jest.mock('@/server-lib/neon', () => ({
  sql: jest.fn(),
}));

import { sql } from '@/server-lib/neon';

const mockQuery = sql as jest.MockedFunction<typeof sql>;

function createRequest(url: string): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'));
}

describe('GET /api/stores', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return all stores without filters', async () => {
    const mockStores = [
      { id: '1', name: 'Store A', country_code: 'FR', city: 'Paris', category: 'Luxury Fashion', featured: true, country_name: 'France', country_flag: '\u{1F1EB}\u{1F1F7}' },
    ];
    mockQuery.mockResolvedValueOnce(mockStores);

    const response = await GET(createRequest('/api/stores'));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveLength(1);
    expect(data[0].name).toBe('Store A');
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('SELECT s.*'),
      []
    );
  });

  it('should filter by country_code', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?country_code=JP'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('s.country_code = $1'),
      ['JP']
    );
  });

  it('should filter by city', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?city=Tokyo'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('s.city = $1'),
      ['Tokyo']
    );
  });

  it('should filter by category', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?category=Luxury+Fashion'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('s.category = $1'),
      ['Luxury Fashion']
    );
  });

  it('should filter by search term', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?search=ginza'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('ILIKE'),
      ['%ginza%']
    );
  });

  it('should filter by featured', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?featured=true'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('s.featured = true'),
      []
    );
  });

  it('should combine multiple filters', async () => {
    mockQuery.mockResolvedValueOnce([]);

    await GET(createRequest('/api/stores?country_code=JP&category=Luxury+Fashion&featured=true'));

    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('s.country_code = $1'),
      expect.arrayContaining(['JP', 'Luxury Fashion'])
    );
  });

  it('should return 500 on database error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB error'));

    const response = await GET(createRequest('/api/stores'));
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Failed to fetch stores');
  });
});
