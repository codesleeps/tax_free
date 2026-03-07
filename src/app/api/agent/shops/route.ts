import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';

/**
 * AI Agent Shops API
 * Structured endpoint for AI agents to query available shops
 */

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse filters
    const countryCode = searchParams.get('country_code');
    const category = searchParams.get('category');
    const city = searchParams.get('city');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '50');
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
      conditions.push(`s.category ILIKE $${paramIndex}`);
      params.push(`%${category}%`);
      paramIndex++;
    }

    if (city) {
      conditions.push(`s.city ILIKE $${paramIndex}`);
      params.push(`%${city}%`);
      paramIndex++;
    }

    if (featured === 'true') {
      conditions.push(`s.featured = true`);
    }

    if (search) {
      conditions.push(`(s.name ILIKE $${paramIndex} OR s.description ILIKE $${paramIndex} OR s.city ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Get total count
    const countResult = await sql(
      `SELECT COUNT(*)::int as total FROM stores s ${whereClause}`,
      params
    );
    const total = countResult[0]?.total || 0;

    // Get shops with pagination
    const queryParams = [...params, limit, offset];
    const shops = await sql(
      `SELECT 
        s.id,
        s.name,
        s.country_code,
        c.name as country_name,
        c.flag_emoji as country_flag,
        c.vat_rate as country_vat_rate,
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

    // AI-friendly response structure
    return NextResponse.json({
      success: true,
      meta: {
        total,
        limit,
        offset,
        has_more: offset + shops.length < total,
        filters_applied: {
          country_code: countryCode,
          category,
          city,
          featured: featured === 'true',
          search
        }
      },
      data: {
        count: shops.length,
        shops: shops
      },
      available_filters: {
        countries: await getAvailableCountries(),
        categories: await getAvailableCategories(),
        cities: await getAvailableCities(countryCode)
      }
    });

  } catch (error) {
    console.error('AI Agent API Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch shops',
      message: String(error)
    }, { status: 500 });
  }
}

// Helper functions for available filters
async function getAvailableCountries() {
  const rows = await sql(`
    SELECT DISTINCT c.code, c.name, c.flag_emoji, c.vat_rate
    FROM countries c
    INNER JOIN stores s ON c.code = s.country_code
    ORDER BY c.name
  `);
  return rows;
}

async function getAvailableCategories() {
  const rows = await sql(`
    SELECT DISTINCT category, COUNT(*)::int as shop_count
    FROM stores
    GROUP BY category
    ORDER BY shop_count DESC
  `);
  return rows;
}

async function getAvailableCities(countryCode?: string | null) {
  if (!countryCode) {
    const rows = await sql(`
      SELECT DISTINCT city, country_code, COUNT(*)::int as shop_count
      FROM stores
      GROUP BY city, country_code
      ORDER BY shop_count DESC
      LIMIT 20
    `);
    return rows;
  }
  
  const rows = await sql(`
    SELECT DISTINCT city, COUNT(*)::int as shop_count
    FROM stores
    WHERE country_code = $1
    GROUP BY city
    ORDER BY shop_count DESC
  `, [countryCode.toUpperCase()]);
  return rows;
}
