import { NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';

export async function GET() {
  try {
    const rows = await sql(
      `SELECT c.*, COUNT(s.id)::int as store_count
       FROM countries c
       LEFT JOIN stores s ON c.code = s.country_code
       GROUP BY c.id
       ORDER BY c.name`
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching countries:', error);
    return NextResponse.json({ error: 'Failed to fetch countries' }, { status: 500 });
  }
}
