import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';
import { auth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const email = session.user.email;

    const rows = await sql(
      `SELECT * FROM user_profiles WHERE email = $1`,
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({
        id: null,
        email,
        display_name: null,
        profile_image_url: null,
        home_country: null,
        preferred_currency: 'USD',
      });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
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
    const { display_name, profile_image_url, home_country, preferred_currency } = body;

    const rows = await sql(
      `INSERT INTO user_profiles (id, email, display_name, profile_image_url, home_country, preferred_currency, created_at, updated_at)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, NOW(), NOW())
       ON CONFLICT (email) DO UPDATE SET
         display_name = EXCLUDED.display_name,
         profile_image_url = EXCLUDED.profile_image_url,
         home_country = EXCLUDED.home_country,
         preferred_currency = EXCLUDED.preferred_currency,
         updated_at = NOW()
       RETURNING *`,
      [email, display_name ?? null, profile_image_url ?? null, home_country ?? null, preferred_currency ?? 'USD']
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
