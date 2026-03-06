/**
 * @jest-environment node
 */
import { GET } from './route';

jest.mock('@/server-lib/neon', () => ({
  sql: jest.fn(),
}));

import { sql } from '@/server-lib/neon';

const mockQuery = sql as jest.MockedFunction<typeof sql>;

describe('GET /api/countries', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return countries with store counts', async () => {
    const mockCountries = [
      {
        id: '1',
        name: 'France',
        code: 'FR',
        flag_emoji: '\u{1F1EB}\u{1F1F7}',
        region: 'Europe',
        vat_rate: '20.00',
        tax_refund_info: 'VAT refund info',
        store_count: 5,
      },
      {
        id: '2',
        name: 'Japan',
        code: 'JP',
        flag_emoji: '\u{1F1EF}\u{1F1F5}',
        region: 'Asia',
        vat_rate: '10.00',
        tax_refund_info: 'Tax-free info',
        store_count: 8,
      },
    ];

    mockQuery.mockResolvedValueOnce(mockCountries);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveLength(2);
    expect(data[0].name).toBe('France');
    expect(data[1].name).toBe('Japan');
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it('should return empty array when no countries exist', async () => {
    mockQuery.mockResolvedValueOnce([]);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveLength(0);
  });

  it('should return 500 on database error', async () => {
    mockQuery.mockRejectedValueOnce(new Error('DB connection failed'));

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Failed to fetch countries');
  });
});
