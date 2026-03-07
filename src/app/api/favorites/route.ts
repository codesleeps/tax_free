import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const favoriteSchema = z.object({
  store_id: z.string().uuid('Invalid store ID format'),
});

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const email = session.user.email;

    const rows = await sql(
      `SELECT f.id as favorite_id, f.created_at as favorited_at, s.*, c.name as country_name, c.flag_emoji as country_flag
       FROM user_favorites f
       JOIN stores s ON f.store_id = s.id
       LEFT JOIN countries c ON s.country_code = c.code
       WHERE f.user_email = $1
       ORDER BY f.created_at DESC`,
      [email]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    return NextResponse.json({ error: 'Failed to fetch favorites' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const email = session.user.email;
    
    const body = await request.json();
    const parseResult = favoriteSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }
    const { store_id } = parseResult.data;

    // Check if already favorited
    const existing = await sql(
      `SELECT id FROM user_favorites WHERE user_email = $1 AND store_id = $2`,
      [email, store_id]
    );

    if (existing && existing.length > 0) {
      return NextResponse.json({ message: 'Already favorited' });
    }

    const rows = await sql(
      `INSERT INTO user_favorites (id, user_email, store_id, created_at)
       VALUES (gen_random_uuid(), $1, $2, NOW())
       RETURNING *`,
      [email, store_id]
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error adding favorite:', error);
    return NextResponse.json({ error: 'Failed to add favorite' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const email = session.user.email;
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('store_id');

    if (!storeId) {
      return NextResponse.json({ error: 'store_id is required' }, { status: 400 });
    }

    await sql(
      `DELETE FROM user_favorites WHERE user_email = $1 AND store_id = $2`,
      [email, storeId]
    );

    return NextResponse.json({ message: 'Favorite removed' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    return NextResponse.json({ error: 'Failed to remove favorite' }, { status: 500 });
  }
}
