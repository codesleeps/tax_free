import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';

/**
 * Shop Search API
 * Semantic search for AI agents to find shops by query
 */

/**
 * Escape SQL LIKE wildcards to prevent unintended pattern matching
 */
function escapeLikePattern(str: string): string {
  return str.replace(/[%_]/g, '\\$&');
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    
    if (!q || q.trim().length < 2) {
      return NextResponse.json({
        success: false,
        error: 'Search query must be at least 2 characters',
        query: q
      }, { status: 400 });
    }

    const escapedQ = escapeLikePattern(q.toLowerCase());
    const query = `%${escapedQ}%`;
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);

    // Search across multiple fields with relevance scoring
    const shops = await sql(`
      SELECT 
        s.id,
        s.name,
        s.country_code,
        c.name as country_name,
        c.flag_emoji as country_flag,
        s.city,
        s.category,
        s.description,
        s.tax_refund_details,
        s.featured,
        -- Relevance scoring
        CASE 
          WHEN LOWER(s.name) = LOWER($1) THEN 100
          WHEN LOWER(s.name) LIKE $2 THEN 80
          WHEN LOWER(s.city) = LOWER($1) THEN 70
          WHEN LOWER(s.category) = LOWER($1) THEN 60
          WHEN LOWER(s.name) LIKE $3 THEN 50
          WHEN LOWER(s.description) LIKE $3 THEN 30
          WHEN LOWER(s.city) LIKE $3 THEN 40
          WHEN LOWER(c.name) LIKE $3 THEN 20
          ELSE 10
        END as relevance_score
      FROM stores s
      LEFT JOIN countries c ON s.country_code = c.code
      WHERE 
        LOWER(s.name) LIKE $3
        OR LOWER(s.description) LIKE $3
        OR LOWER(s.city) LIKE $3
        OR LOWER(s.category) LIKE $3
        OR LOWER(c.name) LIKE $3
        OR LOWER(s.country_code) = LOWER($1)
      ORDER BY relevance_score DESC, s.featured DESC, s.name ASC
      LIMIT $4
    `, [q.trim(), `${escapedQ}%`, query, limit]);

    // Group results by type for AI context
    const grouped = {
      exact_matches: shops.filter((s: any) => s.relevance_score >= 80),
      city_matches: shops.filter((s: any) => s.relevance_score >= 40 && s.relevance_score < 80),
      category_matches: shops.filter((s: any) => s.relevance_score >= 60 && s.relevance_score < 80),
      partial_matches: shops.filter((s: any) => s.relevance_score < 40 && s.relevance_score >= 20),
      related: shops.filter((s: any) => s.relevance_score < 20)
    };

    return NextResponse.json({
      success: true,
      query: q,
      meta: {
        total_results: shops.length,
        limit,
        search_fields: ['name', 'description', 'city', 'category', 'country']
      },
      results: {
        all: shops,
        grouped
      },
      suggestions: generateSuggestions(shops, q)
    });

  } catch (error) {
    console.error('Search API Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Search failed',
      message: String(error)
    }, { status: 500 });
  }
}

function generateSuggestions(shops: any[], query: string) {
  const suggestions: string[] = [];
  
  // Extract unique cities from results
  const cities = [...new Set(shops.map(s => s.city).filter(Boolean))];
  if (cities.length > 0) {
    suggestions.push(`Try searching in: ${cities.slice(0, 3).join(', ')}`);
  }
  
  // Extract unique categories
  const categories = [...new Set(shops.map(s => s.category).filter(Boolean))];
  if (categories.length > 0) {
    suggestions.push(`Categories found: ${categories.slice(0, 3).join(', ')}`);
  }
  
  return suggestions;
}
