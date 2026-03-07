import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);

  try {
    // Create countries table
    await sql`
      CREATE TABLE IF NOT EXISTS countries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        code VARCHAR(10) UNIQUE NOT NULL,
        name VARCHAR(100) NOT NULL,
        region VARCHAR(100),
        vat_rate NUMERIC,
        flag_emoji VARCHAR(10),
        tax_refund_info TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    // Create stores table
    await sql`
      CREATE TABLE IF NOT EXISTS stores (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(200) NOT NULL,
        country_code VARCHAR(10) REFERENCES countries(code),
        city VARCHAR(100),
        address TEXT,
        website VARCHAR(500),
        category VARCHAR(100),
        description TEXT,
        tax_refund_details TEXT,
        latitude NUMERIC,
        longitude NUMERIC,
        image_url VARCHAR(500),
        featured BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    // Create user_profiles table
    await sql`
      CREATE TABLE IF NOT EXISTS user_profiles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        display_name VARCHAR(100),
        profile_image_url VARCHAR(500),
        home_country VARCHAR(10),
        preferred_currency VARCHAR(10),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    // Create user_favorites table
    await sql`
      CREATE TABLE IF NOT EXISTS user_favorites (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_email VARCHAR(255) NOT NULL,
        store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(user_email, store_id)
      )
    `;

    // Create user_visited table
    await sql`
      CREATE TABLE IF NOT EXISTS user_visited (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_email VARCHAR(255) NOT NULL,
        store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
        visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(user_email, store_id)
      )
    `;

    return NextResponse.json({ message: 'Database tables created successfully' });
  } catch (error) {
    console.error('Error setting up database:', error);
    return NextResponse.json({ error: 'Failed to setup database', details: String(error) }, { status: 500 });
  }
}
