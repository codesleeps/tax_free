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
        merchant_id VARCHAR(100),
        refund_partner VARCHAR(50),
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

    // Create refund_requests table
    await sql`
      CREATE TABLE IF NOT EXISTS refund_requests (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_email VARCHAR(255) NOT NULL,
        store_id UUID REFERENCES stores(id),
        store_name VARCHAR(200),
        country_code VARCHAR(10),
        purchase_amount NUMERIC NOT NULL,
        currency VARCHAR(3) DEFAULT 'EUR',
        estimated_refund NUMERIC,
        passport_number VARCHAR(50),
        passport_country VARCHAR(100),
        full_name VARCHAR(200),
        bank_account_name VARCHAR(200),
        bank_iban VARCHAR(50),
        bank_swift VARCHAR(20),
        receipt_image_url VARCHAR(500),
        status VARCHAR(20) DEFAULT 'draft',
        refund_partner VARCHAR(50),
        partner_refund_id VARCHAR(100),
        notes TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    return NextResponse.json({ message: 'Database tables created successfully' });
  } catch (error) {
    console.error('Error setting up database:', error);
    return NextResponse.json({ error: 'Failed to setup database', details: String(error) }, { status: 500 });
  }
}
