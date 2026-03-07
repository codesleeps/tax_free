import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';

/**
 * Shops List API
 * Returns all shops with filtering and pagination
 */

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse filters
    const countryCode = searchParams.get('country_code');
    const category = searchParams.get('category');
    const city = searchParams.get('city');
    const featured = searchParams.get('featured');
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build query conditions
    const conditions: string[] = [];
    const params: (string | boolean | number)[] = [];
    let paramIndex = 1;

    if (countryCode) {
      conditions.push(`s.country_code = $${paramIndex}`);
      params.push(countryCode.toUpperCase());
      paramIndex++;
    }

    if (category) {
      conditions.push(`s.category = $${paramIndex}`);
      params.push(category);
      paramIndex++;
    }

    if (city) {
      conditions.push(`s.city = $${paramIndex}`);
      params.push(city);
      paramIndex++;
    }

    if (featured === 'true') {
      conditions.push(`s.featured = true`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Get shops
    const queryParams = [...params, limit, offset];
    const shops = await sql(
      `SELECT 
        s.id,
        s.name,
        s.country_code,
        c.name as country_name,
        c.flag_emoji as country_flag,
        s.city,
        s.address,
        s.website,
        s.category,
        s.description,
        s.tax_refund_details,
        s.latitude,
        s.longitude,
        s.featured,
        s.created_at
       FROM stores s
       LEFT JOIN countries c ON s.country_code = c.code
       ${whereClause}
       ORDER BY s.featured DESC, s.name ASC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      queryParams
    );

    return NextResponse.json({
      success: true,
      count: shops.length,
      pagination: {
        limit,
        offset,
        has_more: shops.length === limit
      },
      filters: {
        country_code: countryCode,
        category,
        city,
        featured: featured === 'true'
      },
      shops
    });

  } catch (error) {
    console.error('Shops API Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch shops',
      message: String(error)
    }, { status: 500 });
  }
}
