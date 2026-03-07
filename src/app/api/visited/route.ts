import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const visitSchema = z.object({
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
      `SELECT v.id as visit_id, v.visited_at, s.*, c.name as country_name, c.flag_emoji as country_flag
       FROM user_visited v
       JOIN stores s ON v.store_id = s.id
       LEFT JOIN countries c ON s.country_code = c.code
       WHERE v.user_email = $1
       ORDER BY v.visited_at DESC`,
      [email]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching visited stores:', error);
    return NextResponse.json({ error: 'Failed to fetch visited stores' }, { status: 500 });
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
    const parseResult = visitSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }
    const { store_id } = parseResult.data;

    // Check if already visited
    const existing = await sql(
      `SELECT id FROM user_visited WHERE user_email = $1 AND store_id = $2`,
      [email, store_id]
    );

    if (existing && existing.length > 0) {
      return NextResponse.json({ message: 'Already marked as visited' });
    }

    const rows = await sql(
      `INSERT INTO user_visited (id, user_email, store_id, visited_at)
       VALUES (gen_random_uuid(), $1, $2, NOW())
       RETURNING *`,
      [email, store_id]
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error marking store as visited:', error);
    return NextResponse.json({ error: 'Failed to mark store as visited' }, { status: 500 });
  }
}
