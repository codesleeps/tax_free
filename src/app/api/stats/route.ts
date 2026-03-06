import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';
import { auth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const email = session?.user?.email;

    const [countriesResult, storesResult, categoriesResult, favoritesResult, visitedResult] = await Promise.all([
      sql(`SELECT COUNT(*)::int as count FROM countries`),
      sql(`SELECT COUNT(*)::int as count FROM stores`),
      sql(`SELECT COUNT(DISTINCT category)::int as count FROM stores`),
      email
        ? sql(`SELECT COUNT(*)::int as count FROM user_favorites WHERE user_email = $1`, [email])
        : Promise.resolve([{ count: 0 }]),
      email
        ? sql(`SELECT COUNT(*)::int as count FROM user_visited WHERE user_email = $1`, [email])
        : Promise.resolve([{ count: 0 }]),
    ]);

    return NextResponse.json({
      total_countries: countriesResult[0]?.count ?? 0,
      total_stores: storesResult[0]?.count ?? 0,
      total_categories: categoriesResult[0]?.count ?? 0,
      user_favorites: favoritesResult[0]?.count ?? 0,
      user_visited: visitedResult[0]?.count ?? 0,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
