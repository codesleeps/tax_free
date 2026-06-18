// Run: node scripts/seed-db.js
const { neon } = require('@neondatabase/serverless');

const sql = neon(process.env.DATABASE_URL);

async function main() {
  console.log('Creating tables...');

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
  console.log('✓ countries table');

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
  console.log('✓ stores table');

  // Create user tables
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

  await sql`
    CREATE TABLE IF NOT EXISTS user_favorites (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_email VARCHAR(255) NOT NULL,
      store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      UNIQUE(user_email, store_id)
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS user_visited (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_email VARCHAR(255) NOT NULL,
      store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
      visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      UNIQUE(user_email, store_id)
    )
  `;
  console.log('✓ user tables');

  // Seed countries
  console.log('\nSeeding countries...');
  const countries = [
    ['JP', 'Japan', 'Asia', 10.0, '🇯🇵', 'Tax-free shopping for tourists. Min ¥5,000 purchase. Present passport at checkout. Refund given immediately at tax-free counter.'],
    ['KR', 'South Korea', 'Asia', 10.0, '🇰🇷', 'VAT refund for tourists. Min ₩30,000 purchase. Get refund at airport or downtown refund centers.'],
    ['SG', 'Singapore', 'Asia', 9.0, '🇸🇬', 'GST refund for tourists. Min SGD 100. Process refund at airport eTRS kiosks before check-in. GST increased from 8% to 9% in Jan 2024.'],
    ['TH', 'Thailand', 'Asia', 7.0, '🇹🇭', 'VAT refund for tourists. Min ฿2,000 per store. Get VAT refund form and process at airport.'],
    ['AE', 'UAE', 'Middle East', 5.0, '🇦🇪', 'VAT refund for tourists. Min AED 250. Process refund at airport via Planet payment points.'],
    ['FR', 'France', 'Europe', 20.0, '🇫🇷', 'VAT refund for non-EU residents. Min €100.01. Get tax refund form (PABLO) at airport or in-store.'],
    ['IT', 'Italy', 'Europe', 22.0, '🇮🇹', 'VAT refund for non-EU residents. Min €154.94. Present passport and get tax-free form at store.'],
    ['DE', 'Germany', 'Europe', 19.0, '🇩🇪', 'VAT refund for non-EU residents. Min €50. Get tax-free form at store, stamp at airport.'],
    ['ES', 'Spain', 'Europe', 21.0, '🇪🇸', 'VAT refund for non-EU residents. Min €90.16. Get tax-free form at store.'],
    ['GB', 'United Kingdom', 'Europe', 20.0, '🇬🇧', 'VAT refund scheme available at participating retailers. Present purchases at airport for refund.'],
    ['CH', 'Switzerland', 'Europe', 8.1, '🇨🇭', 'VAT refund for non-residents. Min CHF 300. Get export certificate at customs, refund at airport.'],
    ['AT', 'Austria', 'Europe', 20.0, '🇦🇹', 'VAT refund for non-EU residents. Min €75.01. Get tax-free form at store.'],
    ['NL', 'Netherlands', 'Europe', 21.0, '🇳🇱', 'VAT refund for non-EU residents. Min €50. Process via Global Blue or Tax Free Worldwide.'],
    ['PT', 'Portugal', 'Europe', 23.0, '🇵🇹', 'VAT refund for non-EU residents. Min €50. Highest VAT refund in Europe.'],
    ['GR', 'Greece', 'Europe', 24.0, '🇬🇷', 'VAT refund for non-EU residents. Min €50. Get tax-free form and process at airport.'],
    ['US', 'United States', 'North America', 0.0, '🇺🇸', 'No federal VAT. Sales tax varies by state. Some states offer tax-free shopping days.'],
    ['CA', 'Canada', 'North America', 5.0, '🇨🇦', 'GST/HST refund not available for tourists. Some provinces offer point-of-sale rebates.'],
    ['AU', 'Australia', 'Oceania', 10.0, '🇦🇺', 'Tourist Refund Scheme (TRS). Min AUD 300. Claim at airport 30 min before departure.'],
    ['NZ', 'New Zealand', 'Oceania', 15.0, '🇳🇿', 'GST refund not available. Duty-free shopping available at airports.'],
    ['TR', 'Turkey', 'Europe', 18.0, '🇹🇷', 'VAT refund for tourists. Min ₺100. Get tax-free invoice and process at airport.'],
    ['MY', 'Malaysia', 'Asia', 6.0, '🇲🇾', 'GST tourist refund. Min MYR 300. Claim at KLIA airport.'],
    ['HK', 'Hong Kong', 'Asia', 0.0, '🇭🇰', 'No sales tax or VAT! Hong Kong is a free port with tax-free shopping.'],
    ['CZ', 'Czech Republic', 'Europe', 21.0, '🇨🇿', 'VAT refund for non-EU residents. Min CZK 2,001. Get tax-free form at store.'],
    ['QA', 'Qatar', 'Middle East', 0.0, '🇶🇦', 'No VAT in Qatar. Duty-free shopping at Hamad International Airport.'],
    ['IL', 'Israel', 'Middle East', 17.0, '🇮🇱', 'VAT refund for tourists. Min ILS 400. Get refund at Ben Gurion Airport.'],
    ['DK', 'Denmark', 'Europe', 25.0, '🇩🇰', 'VAT refund for non-EU residents. Min DKK 300. Get tax-free form at store.'],
    ['SE', 'Sweden', 'Europe', 25.0, '🇸🇪', 'VAT refund for non-EU residents. Min SEK 200. Process via Global Blue at airport.'],
    ['NO', 'Norway', 'Europe', 25.0, '🇳🇴', 'VAT refund for non-EU/non-Nordic residents. Min NOK 315. Get refund at airport or border.'],
    ['FI', 'Finland', 'Europe', 25.5, '🇫🇮', 'VAT refund for non-EU residents. Min €40. Process at Helsinki Airport Tax Free kiosks.'],
    ['IE', 'Ireland', 'Europe', 23.0, '🇮🇪', 'VAT refund for non-EU residents. Min €30 per receipt. Get refund at Dublin Airport.'],
    ['BE', 'Belgium', 'Europe', 21.0, '🇧🇪', 'VAT refund for non-EU residents. Min €50.01 per store. Process via Global Blue at airport.'],
    ['PL', 'Poland', 'Europe', 23.0, '🇵🇱', 'VAT refund for non-EU residents. Min PLN 200. Get Tax Free form at store, refund at airport.'],
    ['HU', 'Hungary', 'Europe', 27.0, '🇭🇺', 'VAT refund for non-EU residents. Min HUF 50,000. Highest VAT rate in Europe at 27%.'],
    ['RO', 'Romania', 'Europe', 19.0, '🇷🇴', 'VAT refund for non-EU residents. Min RON 500. Get refund at departure airport.'],
    ['IN', 'India', 'Asia', 18.0, '🇮🇳', 'GST refund for tourists via TMES scheme. Min INR 5,000. Process at airport customs.'],
    ['VN', 'Vietnam', 'Asia', 10.0, '🇻🇳', 'VAT refund for tourists. Min VND 2,000,000. Get refund at airport departure terminals.'],
    ['PH', 'Philippines', 'Asia', 12.0, '🇵🇭', 'VAT refund for tourists. Min PHP 3,000 per store. Claim at NAIA airport departure halls.'],
    ['ID', 'Indonesia', 'Asia', 11.0, '🇮🇩', 'VAT refund for tourists. Min IDR 500,000. Get refund at Jakarta or Bali airports.'],
    ['ZA', 'South Africa', 'Africa', 15.0, '🇿🇦', 'VAT refund for tourists. Min ZAR 500 per receipt. Get refund at OR Tambo or Cape Town airports.'],
    ['MA', 'Morocco', 'Africa', 20.0, '🇲🇦', 'VAT refund for tourists. Min MAD 2,000. Process at Casablanca or Marrakech airports.'],
    ['MX', 'Mexico', 'North America', 16.0, '🇲🇽', 'VAT refund for tourists. Min MXN 1,200. Get refund at airport customs before departure.'],
    ['BR', 'Brazil', 'South America', 17.0, '🇧🇷', 'Tax refund available via Tax Free Shopping program. Min BRL 500 per invoice.'],
  ];

  for (const c of countries) {
    await sql`INSERT INTO countries (code, name, region, vat_rate, flag_emoji, tax_refund_info) 
      VALUES (${c[0]}, ${c[1]}, ${c[2]}, ${c[3]}, ${c[4]}, ${c[5]})
      ON CONFLICT (code) DO NOTHING`;
  }
  console.log(`✓ ${countries.length} countries inserted`);

  // Clear and seed stores
  console.log('\nSeeding stores...');
  await sql`DELETE FROM stores`;

  const stores = [
    // Italy
    ['La Rinascente Milan', 'IT', 'Milan', 'Piazza del Duomo, 20121 Milano', 'https://www.rinascente.it', 'Department Store', 'Milan\'s premier department store overlooking the Duomo.', 'Tax refund desk on ground floor. Min €154.94.', 45.4641, 9.19, true],
    ['Prada Galleria Vittorio Emanuele II', 'IT', 'Milan', 'Galleria Vittorio Emanuele II, 63-65, 20121 Milano', 'https://www.prada.com', 'Luxury Fashion', 'The original Prada store in Milan\'s magnificent shopping gallery.', 'Tax refund form provided. Min €154.94.', 45.4658, 9.1903, true],
    ['Harrods', 'GB', 'London', '87-135 Brompton Rd, London SW1X 7XL', 'https://www.harrods.com', 'Department Store', 'The world\'s most famous luxury department store.', 'Tax refund desk in store. Forms stamped at airport.', 51.4994, -0.1633, true],
    ['Selfridges Oxford Street', 'GB', 'London', '400 Oxford St, London W1A 1AB', 'https://www.selfridges.com', 'Department Store', 'Iconic department store on Oxford Street.', 'Tax refund at concierge desk.', 51.5142, -0.153, true],
    ['KaDeWe Berlin', 'DE', 'Berlin', 'Tauentzienstraße 21-24, 10789 Berlin', 'https://www.kadewe.de', 'Department Store', 'Largest department store in continental Europe.', 'Tax refund desk on ground floor. Min €50.', 52.5025, 13.3417, true],
    ['El Corte Inglés Madrid', 'ES', 'Madrid', 'C. de Preciados, 3, 28013 Madrid', 'https://www.elcorteingles.es', 'Department Store', 'Spain\'s largest department store chain flagship.', 'Tax refund desk in store. Min €90.16.', 40.4185, -3.7032, true],
    ['Lotte Duty Free Myeongdong', 'KR', 'Seoul', '30 Eulji-ro, Jung-gu, Seoul', 'https://www.lottedfs.com', 'Duty Free', 'Korea\'s largest duty-free shop.', 'Duty-free prices. Additional tax refund on street-level stores.', 37.5651, 126.9827, true],
    ['King Power Rangnam', 'TH', 'Bangkok', '8 Rangnam Rd, Thanon Phaya Thai, Ratchathewi', 'https://www.kingpower.com', 'Duty Free', 'Thailand\'s premier duty-free complex.', 'Duty-free prices for tourists. Pick up at airport.', 13.758, 100.538, true],
    ['The Dubai Mall', 'AE', 'Dubai', 'Financial Centre Rd, Downtown Dubai', 'https://www.thedubaimall.com', 'Department Store', 'World\'s largest shopping mall with 1,200+ stores.', 'VAT refund via Planet Tax Free. Min AED 250.', 25.1972, 55.2796, true],
    ['ION Orchard', 'SG', 'Singapore', '2 Orchard Turn, Singapore 238801', 'https://www.ionorchard.com', 'Luxury Fashion', 'Singapore\'s most prestigious mall.', 'GST refund via eTRS. Min SGD 100.', 1.304, 103.8318, true],
    ['The Dubai Mall', 'AE', 'Dubai', 'Financial Centre Rd, Downtown Dubai', 'https://www.thedubaimall.com', 'Department Store', 'Worlds largest shopping mall with 1,200 stores, Dubai Aquarium, and ice rink.', 'VAT refund via Planet Tax Free. Min AED 250. Self-service kiosks.', 25.1972, 55.2796, true),
  ];

  for (const s of stores) {
    await sql`INSERT INTO stores (name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) 
      VALUES (${s[0]}, ${s[1]}, ${s[2]}, ${s[3]}, ${s[4]}, ${s[5]}, ${s[6]}, ${s[7]}, ${s[8]}, ${s[9]}, ${s[10]})`;
  }

  const count = await sql`SELECT COUNT(*) as c FROM stores`;
  console.log(`✓ ${count[0].c} stores inserted`);

  console.log('\n✅ Database seeded successfully!');
}

main().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
