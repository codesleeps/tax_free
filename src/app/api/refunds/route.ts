import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/server-lib/neon';
import { auth } from '@/lib/auth';
import { encrypt } from '@/lib/encryption';
import { z } from 'zod';

const refundSchema = z.object({
  store_id: z.string().uuid().optional().nullable(),
  store_name: z.string().max(200).optional().nullable(),
  country_code: z.string().max(10).optional().nullable(),
  purchase_amount: z.number().positive(),
  currency: z.string().length(3).default('EUR'),
  estimated_refund: z.number().optional().nullable(),
  passport_number: z.string().max(50).optional().nullable(),
  passport_country: z.string().max(100).optional().nullable(),
  full_name: z.string().max(200).optional().nullable(),
  bank_account_name: z.string().max(200).optional().nullable(),
  bank_iban: z.string().max(50).optional().nullable(),
  bank_swift: z.string().max(20).optional().nullable(),
  receipt_image_url: z.string().max(500).optional().nullable(),
  notes: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const email = session.user.email;

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    let query = 'SELECT * FROM refund_requests WHERE user_email = $1';
    const params: (string | number)[] = [email];
    let paramIndex = 2;

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const rows = await sql(query, params);
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching refunds:', error);
    return NextResponse.json({ error: 'Failed to fetch refunds' }, { status: 500 });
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
    const parseResult = refundSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.errors[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // Encrypt sensitive fields before storing
    const encryptedPassport = encrypt(data.passport_number || '');
    const encryptedIban = encrypt(data.bank_iban || '');
    const encryptedSwift = encrypt(data.bank_swift || '');

    const rows = await sql(
      `INSERT INTO refund_requests (
        user_email, store_id, store_name, country_code,
        purchase_amount, currency, estimated_refund,
        passport_number, passport_country, full_name,
        bank_account_name, bank_iban, bank_swift,
        receipt_image_url, notes, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 'draft')
      RETURNING *`,
      [
        email, data.store_id, data.store_name, data.country_code,
        data.purchase_amount, data.currency, data.estimated_refund,
        encryptedPassport, data.passport_country, data.full_name,
        data.bank_account_name, encryptedIban, encryptedSwift,
        data.receipt_image_url, data.notes,
      ]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating refund:', error);
    return NextResponse.json({ error: 'Failed to create refund request' }, { status: 500 });
  }
}
