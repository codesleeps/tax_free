import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';

/**
 * Escape SQL LIKE wildcards to prevent unintended pattern matching
 */
function escapeLikePattern(str: string): string {
  return str.replace(/[%_]/g, '\\$&');
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const countryCode = searchParams.get('country_code');
    const city = searchParams.get('city');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');

    const conditions: string[] = [];
    const params: (string | boolean)[] = [];
    let paramIndex = 1;

    if (countryCode) {
      conditions.push(`s.country_code = $${paramIndex}`);
      params.push(countryCode);
      paramIndex++;
    }

    if (city) {
      conditions.push(`s.city = $${paramIndex}`);
      params.push(city);
      paramIndex++;
    }

    if (category) {
      conditions.push(`s.category = $${paramIndex}`);
      params.push(category);
      paramIndex++;
    }

    if (search) {
      conditions.push(`(s.name ILIKE $${paramIndex} OR s.description ILIKE $${paramIndex} OR s.city ILIKE $${paramIndex})`);
      params.push(`%${escapeLikePattern(search)}%`);
      paramIndex++;
    }

    if (featured === 'true') {
      conditions.push(`s.featured = true`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const rows = await sql(
      `SELECT s.*, c.name as country_name, c.flag_emoji as country_flag
       FROM stores s
       LEFT JOIN countries c ON s.country_code = c.code
       ${whereClause}
       ORDER BY s.featured DESC, s.name ASC`,
      params
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching stores:', error);
    return NextResponse.json({ error: 'Failed to fetch stores' }, { status: 500 });
  }
}
