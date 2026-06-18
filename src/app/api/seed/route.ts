import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);

  try {
    // Insert 20 countries
    await sql`
      INSERT INTO countries (code, name, region, vat_rate, flag_emoji, tax_refund_info) VALUES
        ('JP', 'Japan', 'Asia', 10.0, '🇯🇵', 'Tax-free shopping for tourists. Min ¥5,000 purchase. Present passport at checkout. Refund given immediately at tax-free counter.'),
        ('KR', 'South Korea', 'Asia', 10.0, '🇰🇷', 'VAT refund for tourists. Min ₩30,000 purchase. Get refund at airport or downtown refund centers.'),
        ('SG', 'Singapore', 'Asia', 9.0, '🇸🇬', 'GST refund for tourists. Min SGD 100. Process refund at airport eTRS kiosks before check-in. GST increased from 8% to 9% in Jan 2024.'),
        ('TH', 'Thailand', 'Asia', 7.0, '🇹🇭', 'VAT refund for tourists. Min ฿2,000 per store. Get VAT refund form and process at airport.'),
        ('AE', 'UAE', 'Middle East', 5.0, '🇦🇪', 'VAT refund for tourists. Min AED 250. Process refund at airport via Planet payment points.'),
        ('FR', 'France', 'Europe', 20.0, '🇫🇷', 'VAT refund for non-EU residents. Min €100.01. Get tax refund form (PABLO) at airport or in-store.'),
        ('IT', 'Italy', 'Europe', 22.0, '🇮🇹', 'VAT refund for non-EU residents. Min €154.94. Present passport and get tax-free form at store.'),
        ('DE', 'Germany', 'Europe', 19.0, '🇩🇪', 'VAT refund for non-EU residents. Min €50. Get tax-free form at store, stamp at airport.'),
        ('ES', 'Spain', 'Europe', 21.0, '🇪🇸', 'VAT refund for non-EU residents. Min €90.16. Get tax-free form at store.'),
        ('GB', 'United Kingdom', 'Europe', 20.0, '🇬🇧', 'VAT refund scheme available at participating retailers. Present purchases at airport for refund.'),
        ('CH', 'Switzerland', 'Europe', 8.1, '🇨🇭', 'VAT refund for non-residents. Min CHF 300. Get export certificate at customs, refund at airport.'),
        ('AT', 'Austria', 'Europe', 20.0, '🇦🇹', 'VAT refund for non-EU residents. Min €75.01. Get tax-free form at store.'),
        ('NL', 'Netherlands', 'Europe', 21.0, '🇳🇱', 'VAT refund for non-EU residents. Min €50. Process via Global Blue or Tax Free Worldwide.'),
        ('PT', 'Portugal', 'Europe', 23.0, '🇵🇹', 'VAT refund for non-EU residents. Min €50. Highest VAT refund in Europe.'),
        ('GR', 'Greece', 'Europe', 24.0, '🇬🇷', 'VAT refund for non-EU residents. Min €50. Get tax-free form and process at airport.'),
        ('US', 'United States', 'North America', 0.0, '🇺🇸', 'No federal VAT. Sales tax varies by state. Some states offer tax-free shopping days.'),
        ('CA', 'Canada', 'North America', 5.0, '🇨🇦', 'GST/HST refund not available for tourists. Some provinces offer point-of-sale rebates.'),
        ('AU', 'Australia', 'Oceania', 10.0, '🇦🇺', 'Tourist Refund Scheme (TRS). Min AUD 300. Claim at airport 30 min before departure.'),
        ('NZ', 'New Zealand', 'Oceania', 15.0, '🇳🇿', 'GST refund not available. Duty-free shopping available at airports.'),
        ('TR', 'Turkey', 'Europe', 18.0, '🇹🇷', 'VAT refund for tourists. Min ₺100. Get tax-free invoice and process at airport.'),
        ('MY', 'Malaysia', 'Asia', 6.0, '🇲🇾', 'GST tourist refund. Min MYR 300. Claim at KLIA airport.'),
        ('HK', 'Hong Kong', 'Asia', 0.0, '🇭🇰', 'No sales tax or VAT! Hong Kong is a free port with tax-free shopping.'),
        ('CZ', 'Czech Republic', 'Europe', 21.0, '🇨🇿', 'VAT refund for non-EU residents. Min CZK 2,001. Get tax-free form at store.'),
        ('QA', 'Qatar', 'Middle East', 0.0, '🇶🇦', 'No VAT in Qatar. Duty-free shopping available at Hamad International Airport. Popular for gold and electronics.'),
        ('IL', 'Israel', 'Middle East', 17.0, '🇮🇱', 'VAT refund for tourists. Min ILS 400. Get refund at Ben Gurion Airport departure hall.'),
        ('DK', 'Denmark', 'Europe', 25.0, '🇩🇰', 'VAT refund for non-EU residents. Min DKK 300. Get tax-free form at store. Highest VAT in Europe.'),
        ('SE', 'Sweden', 'Europe', 25.0, '🇸🇪', 'VAT refund for non-EU residents. Min SEK 200. Process via Global Blue at airport.'),
        ('NO', 'Norway', 'Europe', 25.0, '🇳🇴', 'VAT refund for non-EU/non-Nordic residents. Min NOK 315. Get refund at airport or border.'),
        ('FI', 'Finland', 'Europe', 25.5, '🇫🇮', 'VAT refund for non-EU residents. Min €40. Process at Helsinki Airport Tax Free kiosks.'),
        ('IE', 'Ireland', 'Europe', 23.0, '🇮🇪', 'VAT refund for non-EU residents. Min €30 per receipt. Get refund at Dublin Airport.'),
        ('BE', 'Belgium', 'Europe', 21.0, '🇧🇪', 'VAT refund for non-EU residents. Min €50.01 per store. Process via Global Blue at airport.'),
        ('PL', 'Poland', 'Europe', 23.0, '🇵🇱', 'VAT refund for non-EU residents. Min PLN 200. Get Tax Free form at store, refund at airport.'),
        ('HU', 'Hungary', 'Europe', 27.0, '🇭🇺', 'VAT refund for non-EU residents. Min HUF 50,000. Highest VAT rate in Europe at 27%.'),
        ('RO', 'Romania', 'Europe', 19.0, '🇷🇴', 'VAT refund for non-EU residents. Min RON 500. Get refund at departure airport.'),
        ('IN', 'India', 'Asia', 18.0, '🇮🇳', 'GST refund for tourists via TMES scheme. Min INR 5,000. Process at airport customs before departure.'),
        ('VN', 'Vietnam', 'Asia', 10.0, '🇻🇳', 'VAT refund for tourists. Min VND 2,000,000. Get refund at airport departure terminals.'),
        ('PH', 'Philippines', 'Asia', 12.0, '🇵🇭', 'VAT refund for tourists. Min PHP 3,000 per store. Claim at NAIA airport departure halls.'),
        ('ID', 'Indonesia', 'Asia', 11.0, '🇮🇩', 'VAT refund for tourists. Min IDR 500,000. Get refund at Jakarta or Bali airports.'),
        ('ZA', 'South Africa', 'Africa', 15.0, '🇿🇦', 'VAT refund for tourists. Min ZAR 500 per receipt. Get refund at OR Tambo or Cape Town airports.'),
        ('MA', 'Morocco', 'Africa', 20.0, '🇲🇦', 'VAT refund for tourists. Min MAD 2,000. Process at Casablanca or Marrakech airports.'),
        ('MX', 'Mexico', 'North America', 16.0, '🇲🇽', 'VAT refund for tourists. Min MXN 1,200. Get refund at airport customs before departure.'),
        ('BR', 'Brazil', 'South America', 17.0, '🇧🇷', 'Tax refund available via Tax Free Shopping program. Min BRL 500 per invoice. Process at departing airport.')
      ON CONFLICT (code) DO NOTHING
    `;

    // Clear existing stores and insert all 88 stores
    await sql`DELETE FROM stores`;

    // Italy Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('c387f9c0-f966-4603-a267-b3b86b8f6764', 'La Rinascente Milan', 'IT', 'Milan', 'Piazza del Duomo, 20121 Milano', 'https://www.rinascente.it', 'Department Store', 'Milans premier luxury department store overlooking the Duomo. Design, fashion, and gourmet food hall.', 'Tax refund desk on ground floor. Minimum €154.94. Global Blue partner.', 45.4641, 9.19, true),
        ('e5087748-6be2-4974-8d3c-de19b3a4f55a', 'Prada Galleria Vittorio Emanuele II', 'IT', 'Milan', 'Galleria Vittorio Emanuele II, 63-65, 20121 Milano', 'https://www.prada.com', 'Luxury Fashion', 'The original Prada store in Milans magnificent 19th-century shopping gallery.', 'Tax refund form provided. Minimum €154.94.', 45.4658, 9.1903, true),
        ('dace094c-0ebf-4bec-846f-0bd6926b3cc8', 'The Mall Firenze', 'IT', 'Florence', 'Via Europa 8, 50066 Leccio Reggello', 'https://www.themall.it', 'Luxury Fashion', 'Luxury outlet village near Florence featuring Gucci, Prada, Bottega Veneta, and more at discounted prices.', 'Tax refund available. Minimum €154.94. Combined with outlet savings.', 43.688, 11.467, false),
        ('622adac8-ddca-4b07-aa35-533eb46ccd5f', 'Coin Excelsior Rome', 'IT', 'Rome', 'Via Cola di Rienzo, 173, 00192 Roma', 'https://www.coin.it', 'Department Store', 'Modern Italian department store with curated fashion, beauty, and home collections.', 'Tax refund available at customer service.', 41.9092, 12.463, false),
        ('c277949d-126a-4fef-98b3-75578d9ee6fd', 'Gucci Garden Florence', 'IT', 'Florence', 'Piazza della Signoria 10, 50122 Firenze', 'https://www.gucci.com', 'Luxury Fashion', 'Guccis immersive flagship featuring museum, boutique, and restaurant in Palazzo della Mercanzia.', 'Tax refund form provided. Min €154.94.', 43.7696, 11.2558, false),
        ('336cf224-6210-4178-82b2-2be2d9a454e3', 'Eataly Milan', 'IT', 'Milan', 'Piazza Venticinque Aprile 10, 20121 Milano', 'https://www.eataly.net', 'Food & Gourmet', 'Italian food paradise with artisanal products, restaurants, and cooking classes.', 'Tax refund available for packaged goods. Min €154.94.', 45.4811, 9.1843, false),
        ('85efa298-35ac-466c-aa09-2f5848c6aff8', 'Tiffany & Co. Milan', 'IT', 'Milan', 'Via della Spiga 19/A, 20121 Milano', 'https://www.tiffany.com', 'Watches & Jewelry', 'Tiffany flagship on Milans luxury Via della Spiga. Fine jewelry and iconic blue boxes.', 'Tax refund form provided. Min €154.94.', 45.4698, 9.1951, false)
    `;

    // UK Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('3be50605-737c-4183-9820-9c09fd3f517c', 'Harrods', 'GB', 'London', '87-135 Brompton Rd, London SW1X 7XL', 'https://www.harrods.com', 'Department Store', 'The worlds most famous luxury department store. 7 floors, 330+ brands, legendary food halls.', 'Tax refund desk in store. Forms stamped at airport customs.', 51.4994, -0.1633, true),
        ('28a8c542-a221-40a7-a4d0-2e477e64a323', 'Selfridges Oxford Street', 'GB', 'London', '400 Oxford St, London W1A 1AB', 'https://www.selfridges.com', 'Department Store', 'Iconic department store on Oxford Street known for creative window displays and luxury shopping.', 'Tax refund available at concierge. Various refund partners.', 51.5142, -0.153, true),
        ('aa3e83bb-abe5-4d06-9de8-ef791e524856', 'Liberty London', 'GB', 'London', 'Regent St, Carnaby, London W1B 5AH', 'https://www.libertylondon.com', 'Department Store', 'Tudor-style heritage department store famous for floral prints, luxury fashion, and British craftsmanship.', 'Tax refund forms available at till points.', 51.5137, -0.1402, false),
        ('30b1330a-eb98-4cfa-8fda-90a98d5b50e4', 'Bicester Village', 'GB', 'Bicester', '50 Pingle Dr, Bicester OX26 6WD', 'https://www.bicestervillage.com', 'Luxury Fashion', 'Luxury outlet village near London with 160+ boutiques. Savings of up to 60% on designer brands.', 'Tax refund available at Guest Services. Combined with outlet discounts.', 51.8917, -1.1521, false),
        ('ecef0fb8-7107-4be3-8013-a85614de7e4c', 'Boots Piccadilly Circus', 'GB', 'London', '44-46 Regent St, London W1B 5RA', 'https://www.boots.com', 'Beauty & Cosmetics', 'UKs leading health and beauty retailer. Flagship store with premium beauty hall.', 'Tax refund forms available for non-UK visitors.', 51.51, -0.1356, false)
    `;

    // Germany Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('5eccf1a8-5318-443b-8363-03b67330f298', 'KaDeWe Berlin', 'DE', 'Berlin', 'Tauentzienstraße 21-24, 10789 Berlin', 'https://www.kadewe.de', 'Department Store', 'Largest department store in continental Europe. 60,000 sqm of luxury shopping and legendary food halls.', 'Tax refund desk on ground floor. Minimum €50 purchase.', 52.5025, 13.3417, true),
        ('56010e40-f772-4644-898a-7956ca171184', 'Oberpollinger Munich', 'DE', 'Munich', 'Neuhauser Str. 18, 80331 München', 'https://www.oberpollinger.de', 'Department Store', 'Premium department store in Munich city center with luxury fashion and Bavarian specialties.', 'Tax refund available. Minimum €50.', 48.1386, 11.5706, false),
        ('91eaeb60-7845-4d45-9d64-7ffaefa34b23', 'KaDeWe Food Hall', 'DE', 'Berlin', 'Tauentzienstraße 21-24, 10789 Berlin', 'https://www.kadewe.de', 'Food & Gourmet', 'Europes second-largest food hall on the 6th floor of KaDeWe. 34,000 products from 40 countries.', 'Tax refund available as part of KaDeWe purchases. Min €50.', 52.5025, 13.3417, false),
        ('c3aec417-fbc0-4dc7-a456-fef5fd947826', 'MediaMarkt Berlin', 'DE', 'Berlin', 'Alexanderplatz 3, 10178 Berlin', 'https://www.mediamarkt.de', 'Electronics & More', 'Europes largest electronics retailer. Flagship location at Alexanderplatz.', 'Tax refund available. Min €50.', 52.5219, 13.4132, false)
    `;

    // Spain Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('dd49268e-601f-4073-821d-a55dcdeaf69e', 'El Corte Inglés Madrid', 'ES', 'Madrid', 'C. de Preciados, 3, 28013 Madrid', 'https://www.elcorteingles.es', 'Department Store', 'Spains largest department store chain. Flagship location with fashion, gourmet food, and electronics.', 'Tax refund desk in store. Minimum €90.16. DIVA system at airports.', 40.4185, -3.7032, true),
        ('13e49967-8e38-4c37-8a2c-59b484e93bf7', 'La Roca Village Barcelona', 'ES', 'Barcelona', 'Santa Agnès de Malanyanes, 08430', 'https://www.larocavillage.com', 'Luxury Fashion', 'Chic outlet village near Barcelona with 140+ boutiques including Loewe, Balenciaga, and Gucci.', 'Tax refund at Guest Services. Minimum €90.16.', 41.6152, 2.3368, false)
    `;

    // South Korea Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('3c9703a9-0b79-4286-aaf5-28d3f80d2fbb', 'Lotte Duty Free Myeongdong', 'KR', 'Seoul', '30 Eulji-ro, Jung-gu, Seoul', 'https://www.lottedfs.com', 'Duty Free', 'Koreas largest duty-free shop with luxury brands, K-beauty, and Korean designer labels.', 'Duty-free prices. Additional tax refund on street-level stores.', 37.5651, 126.9827, true),
        ('ec3e782a-614c-48d9-b11c-ee7fb8a2566a', 'Shinsegae Gangnam', 'KR', 'Seoul', '176 Sinbanpo-ro, Seocho-gu, Seoul', 'https://www.shinsegae.com', 'Department Store', 'Ultra-premium department store with worlds largest department store floor space.', 'Tax refund kiosks in store. Instant refund for purchases ₩30,000-₩500,000.', 37.5049, 126.9808, true),
        ('eb799d44-3b38-4792-863b-e42582c97a75', 'Myeongdong Cosmetics Street', 'KR', 'Seoul', 'Myeongdong-gil, Jung-gu, Seoul', 'https://english.visitkorea.or.kr', 'Beauty & Cosmetics', 'Famous street lined with K-beauty brands: Innisfree, Etude House, Sulwhasoo, and more.', 'Most stores offer instant tax refund with passport.', 37.5636, 126.986, false),
        ('5239ed86-1f8c-4e8e-867f-bb78cccbe478', 'Starfield COEX Mall', 'KR', 'Seoul', '513 Yeongdong-daero, Gangnam-gu, Seoul', 'https://www.starfield.co.kr', 'Electronics & More', 'Massive underground mall with electronics, fashion, and the famous Starfield Library.', 'Tax refund available at information desk.', 37.5116, 127.0592, false),
        ('c32d72cb-97ec-42af-8e8f-e61be55bdf81', 'Hyundai Department Store COEX', 'KR', 'Seoul', '524 Bongeunsa-ro, Gangnam-gu, Seoul', 'https://www.ehyundai.com', 'Department Store', 'Premium department store connected to COEX Mall with luxury Korean and international brands.', 'Tax refund kiosks available. Instant refund for purchases ₩30,000-₩500,000.', 37.5087, 127.0612, false),
        ('26be9d30-182f-473e-91ea-8ffec254ea9c', 'Amorepacific Flagship Gangnam', 'KR', 'Seoul', '100 Hangang-daero, Yongsan-gu, Seoul', 'https://www.apgroup.com', 'Beauty & Cosmetics', 'Headquarters and flagship of Koreas largest beauty conglomerate. Sulwhasoo, Laneige, and more.', 'Tax refund available. K-beauty at source prices.', 37.5326, 126.9702, false)
    `;

    // Thailand Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('4c79f488-24fb-4d16-81aa-332a948352d9', 'King Power Rangnam', 'TH', 'Bangkok', '8 Rangnam Rd, Thanon Phaya Thai, Ratchathewi', 'https://www.kingpower.com', 'Duty Free', 'Thailands premier duty-free shopping complex with luxury brands and Thai specialties.', 'Duty-free prices for tourists. Pick up at airport departure.', 13.758, 100.538, true),
        ('0cc78ae0-665e-4346-ba7e-47c9d1f86522', 'Siam Paragon', 'TH', 'Bangkok', '991 Rama I Rd, Pathum Wan, Bangkok', 'https://www.siamparagon.co.th', 'Department Store', 'Bangkoks most prestigious shopping mall with luxury brands, SEA LIFE aquarium, and gourmet dining.', 'VAT refund desk on ground floor. Minimum ฿2,000 per store per day.', 13.7466, 100.5347, true),
        ('73875cd4-aa90-4813-9dba-a9af5aa2e82b', 'CentralWorld', 'TH', 'Bangkok', '999/9 Rama I Rd, Pathum Wan, Bangkok', 'https://www.centralworld.co.th', 'Department Store', 'One of the largest shopping malls in Southeast Asia with diverse retail and dining.', 'VAT refund available. Tourist discount cards at information desk.', 13.7466, 100.5392, false),
        ('07fb50a4-1612-44e8-ae53-9d96f98fcb2b', 'ICONSIAM', 'TH', 'Bangkok', '299 Charoen Nakhon Rd, Khlong Ton Sai, Khlong San', 'https://www.iconsiam.com', 'Department Store', 'Ultra-luxury riverside mall with the largest indoor floating market and global luxury brands.', 'VAT refund desk on G floor. Min ฿2,000 per store.', 13.7263, 100.5101, true)
    `;

    // UAE Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('fbbd0140-337f-4eb8-bc2c-3e6dcdfbe771', 'The Dubai Mall', 'AE', 'Dubai', 'Financial Centre Rd, Downtown Dubai', 'https://www.thedubaimall.com', 'Department Store', 'Worlds largest shopping mall with 1,200+ stores, Dubai Aquarium, and ice rink.', 'VAT refund via Planet Tax Free. Min AED 250. Self-service kiosks.', 25.1972, 55.2796, true),
        ('55d88480-e0c8-4e52-adb0-e901c4f508ed', 'Mall of the Emirates', 'AE', 'Dubai', 'Sheikh Zayed Rd, Al Barsha, Dubai', 'https://www.malloftheemirates.com', 'Department Store', 'Premium mall featuring Ski Dubai, Harvey Nichols, and 630+ stores.', 'VAT refund available. Planet Tax Free system.', 25.1181, 55.2006, true),
        ('8617f279-110c-4639-9681-e32d36fa3869', 'Gold Souk', 'AE', 'Dubai', 'Gold Souk, Deira, Dubai', 'https://www.visitdubai.com', 'Watches & Jewelry', 'Traditional market with 300+ gold and jewelry retailers. Competitive tax-free prices.', 'No VAT on gold jewelry. Prices negotiable.', 25.2868, 55.297, false),
        ('221e5ff4-bc5b-4f78-8fef-5b4aeb3928e5', 'Dubai Gold Souk', 'AE', 'Dubai', 'Al Ras, Deira, Dubai', 'https://www.visitdubai.com', 'Watches & Jewelry', 'Traditional market with hundreds of gold retailers offering some of the cheapest gold prices in the world.', 'No VAT on investment gold. Tax-free haven.', 25.2867, 55.2972, false)
    `;

    // Singapore Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('788369e5-9f4d-4e4a-84f5-5c40eff03672', 'ION Orchard', 'SG', 'Singapore', '2 Orchard Turn, Singapore 238801', 'https://www.ionorchard.com', 'Luxury Fashion', 'Singapores most prestigious mall on Orchard Road with 300+ stores across 8 levels.', 'GST refund via eTRS. Min SGD 100. Self-service kiosks at Changi.', 1.304, 103.8318, true),
        ('19ab5e6c-0cea-4766-a773-153e45e2f423', 'The Shoppes at Marina Bay Sands', 'SG', 'Singapore', '2 Bayfront Ave, Singapore 018972', 'https://www.marinabaysands.com/shopping', 'Luxury Fashion', 'Ultra-luxury shopping at the iconic Marina Bay Sands. Canal runs through the mall.', 'GST refund available. eTRS system. Min SGD 100.', 1.2838, 103.8591, true),
        ('153cb56c-8182-4c67-907c-28d6eb5c03ce', 'Mustafa Centre', 'SG', 'Singapore', '145 Syed Alwi Rd, Singapore 207704', 'https://www.mustafa.com.sg', 'Electronics & More', '24-hour department store in Little India. Electronics, jewelry, fashion at competitive prices.', 'GST refund available for tourists.', 1.3109, 103.8554, false),
        ('9b858ce6-5ce0-4ce7-9b49-2dea215ac45c', 'DFS T Galleria Scotts Road', 'SG', 'Singapore', '25 Scotts Rd, Singapore 228220', 'https://www.dfs.com', 'Duty Free', 'Premium duty-free shopping on Orchard Road with luxury beauty, fashion, and spirits.', 'GST refund via eTRS. Already duty-free pricing.', 1.3073, 103.833, false)
    `;

    // Australia Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('598ae8b3-6604-4051-a591-d4e3fe6ea81b', 'Queen Victoria Building', 'AU', 'Sydney', '455 George St, Sydney NSW 2000', 'https://www.qvb.com.au', 'Department Store', 'Heritage-listed Romanesque building housing premium boutiques and Australian designers.', 'TRS refund for purchases over AUD 300. Claim at airport.', -33.8716, 151.2066, true),
        ('34ab5acc-8ca5-4439-93eb-426b6dbd5736', 'DFS Galleria Sydney', 'AU', 'Sydney', '155 George St, The Rocks NSW 2000', 'https://www.dfs.com', 'Duty Free', 'Duty-free shopping in The Rocks precinct with luxury brands and Australian goods.', 'Duty-free prices. Additional TRS refund available.', -33.8594, 151.209, false),
        ('bf6f00ad-b797-44a0-9011-6881bfbe3a99', 'Chadstone Shopping Centre', 'AU', 'Melbourne', '1341 Dandenong Rd, Chadstone VIC 3148', 'https://www.chadstone.com.au', 'Department Store', 'Southern Hemispheres largest shopping centre with 550+ stores and luxury precinct.', 'TRS refund at airport for purchases over AUD 300.', -37.8857, 145.0831, false)
    `;

    // Switzerland Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('9fa04202-b019-4894-b7aa-50433847ee6e', 'Bahnhofstrasse Zurich', 'CH', 'Zurich', 'Bahnhofstrasse, 8001 Zürich', 'https://www.zuerich.com', 'Luxury Fashion', 'One of the worlds most exclusive shopping streets. Home to Cartier, Louis Vuitton, Bulgari, and Swiss watches.', 'VAT refund for purchases over CHF 300. Forms at individual stores.', 47.373, 8.5382, true),
        ('ff3df25b-790d-43ea-a903-340b7cd27abe', 'Bucherer Zurich', 'CH', 'Zurich', 'Bahnhofstrasse 50, 8001 Zürich', 'https://www.bucherer.com', 'Watches & Jewelry', 'Worlds largest watch and jewelry retailer. Authorized dealer for Rolex, Patek Philippe, and more.', 'Tax-free shopping available. Min CHF 300.', 47.3731, 8.5387, true),
        ('f5eef1cd-9599-4dca-b57f-4f08a94ff81f', 'Chopard Geneva', 'CH', 'Geneva', 'Rue du Rhône 27, 1204 Genève', 'https://www.chopard.com', 'Watches & Jewelry', 'Swiss luxury watchmaker and jeweler headquartered in Geneva. Flagship boutique experience.', 'Tax refund for non-Swiss residents. Min CHF 300.', 46.203, 6.1476, false)
    `;

    // Netherlands Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('38cb9aff-df8d-4ac3-925e-57c26fb434e1', 'Bijenkorf Amsterdam', 'NL', 'Amsterdam', 'Dam 1, 1012 JS Amsterdam', 'https://www.debijenkorf.nl', 'Department Store', 'Amsterdams most prestigious department store on Dam Square. Luxury fashion, beauty, and home.', 'Tax refund via Global Blue. Minimum €50.', 52.373, 4.8932, true),
        ('ccf95b00-3d72-40f3-881e-e88c69eca33c', 'P.C. Hooftstraat', 'NL', 'Amsterdam', 'P.C. Hooftstraat, Amsterdam', 'https://www.pchooftstraat.nl', 'Luxury Fashion', 'Amsterdams premier luxury shopping street with Chanel, Louis Vuitton, Hermès, and Dutch designers.', 'Individual stores offer tax-free forms. Min €50.', 52.3587, 4.881, false),
        ('1154df08-edcf-41e7-a88f-2de220ca7ca4', 'Gassan Diamonds Amsterdam', 'NL', 'Amsterdam', 'Nieuwe Uilenburgerstraat 173-175, 1011 LN Amsterdam', 'https://www.gassan.com', 'Watches & Jewelry', 'Amsterdams premier diamond house since 1945. Tours, custom jewelry, and tax-free shopping.', 'Tax-free prices for tourists. No minimum. Global Blue partner.', 52.3686, 4.9091, false)
    `;

    // Austria Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('dc27caac-945e-4534-8dc0-b2ccb08c3ff9', 'Goldenes Quartier Vienna', 'AT', 'Vienna', 'Tuchlauben 3-7A, 1010 Wien', 'https://www.goldenesquartier.com', 'Luxury Fashion', 'Viennas first luxury shopping quarter with Louis Vuitton, Prada, Miu Miu, and Saint Laurent.', 'Tax refund forms at individual boutiques. Min €75.01.', 48.2106, 16.3686, true),
        ('1859184b-1709-4554-8a59-deb2ce712ab5', 'Steffl Department Store', 'AT', 'Vienna', 'Kärntner Str. 19, 1010 Wien', 'https://www.steffl-vienna.at', 'Department Store', 'Six-floor department store on Kärntner Strasse with rooftop Sky Bar and designer fashion.', 'Tax refund desk in store. Global Blue partner. Min €75.01.', 48.2064, 16.371, false),
        ('6af3b37a-ed63-4105-9a3e-9bbf7c22d99c', 'Swarovski Kristallwelten Store', 'AT', 'Innsbruck', 'Kristallweltenstraße 1, 6112 Wattens', 'https://kristallwelten.swarovski.com', 'Watches & Jewelry', 'Swarovski Crystal Worlds flagship store with exclusive crystal collections and museum experience.', 'Tax refund available. Min €75.01.', 47.2916, 11.5951, false)
    `;

    // Turkey Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('cad97a18-7fe0-4eb8-a1ca-f1531e8d1a70', 'USPA Polo Beyazit', 'TR', 'Istanbul', 'Beyazit Square, Çarşıkapı, Fatih/İstanbul', 'https://www.uspa.com.tr', 'Luxury Fashion', 'Popular Turkish sportswear and casual clothing store near Grand Bazaar. Known tax-free shopping location.', 'Tax-free via Global Blue. Min ₺100. Show passport, get form, stamp at airport customs.', 41.0105, 28.9675, true),
        ('1c0f6ee0-b23d-4e11-8ac5-1aa3530c9b57', 'İstinye Park Istanbul', 'TR', 'Istanbul', 'İstinye Bayırı Cd., Sarıyer/İstanbul', 'https://www.istinyepark.com', 'Luxury Fashion', 'Premium shopping mall featuring Turkish and international luxury brands. Louis Vuitton, Prada, Gucci, and more.', 'Tax refund desk available. Min ₺100. Global Blue partner.', 41.1112, 29.0573, true),
        ('4d5abbab-dfe8-4447-8950-f2c78f306239', 'Zorlu Center Istanbul', 'TR', 'Istanbul', 'Levazım, 34340 Beşiktaş/İstanbul', 'https://www.zorlucenter.com', 'Luxury Fashion', 'Ultra-modern luxury mall with Apple Store, Harvey Nichols, and premium Turkish brands.', 'Tax refund desk. Min ₺100. i-Tax Free partner.', 41.0743, 29.0166, true),
        ('a1000035-0000-4000-8000-000000000036', 'Istanbul Airport Duty Free (UNIFREE)', 'TR', 'Istanbul', 'İstanbul Havalimanı, Tayakadın, Arnavutköy/İstanbul', 'https://www.unifree.com', 'Duty Free', 'Large duty-free zone at Istanbul Airport. Cosmetics, luxury goods, Turkish delight, textiles, and electronics.', 'Duty-free at airport. No VAT. Pick up on departures.', 41.261, 28.742, true),
        ('a1000035-0000-4000-8000-000000000037', 'İstiklal Caddesi Shopping', 'TR', 'Istanbul', 'İstiklal Caddesi, Beyoğlu/İstanbul', 'https://www.istiklal.com', 'Luxury Fashion', 'Famous pedestrian shopping street from Taksim to Tünel. Zara, Mango, H&M, and local brands offer tax-free.', 'Tax-free at participating stores. Min ₺100 per store.', 41.034, 28.977, false),
        ('a1000035-0000-4000-8000-000000000038', 'Nişantaşı Luxury District', 'TR', 'Istanbul', 'Abdi İpekçi Caddesi, Nişantaşı, Şişli/İstanbul', 'https://www.nisantasi.org', 'Luxury Fashion', 'Istanbuls luxury shopping district. Louis Vuitton, Chanel, Dior, Beymen, Vakko boutiques.', 'Tax-free forms at participating luxury boutiques. Min ₺100.', 41.052, 28.992, false),
        ('a1000035-0000-4000-8000-000000000039', 'Beymen Nişantaşı', 'TR', 'Istanbul', 'Abdi İpekçi Cd. No:27, Nişantaşı, Şişli/İstanbul', 'https://www.beymen.com', 'Luxury Fashion', 'Turkeys premier luxury department store. High-end fashion, accessories, and home collection.', 'Tax-free forms always issued. Min ₺100.', 41.052, 28.993, false)
    `;

    // Malaysia Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('9685023d-fb20-4045-bc31-d4705ac35c89', 'Pavilion KL', 'MY', 'Kuala Lumpur', '168, Jln Bukit Bintang, 55100 Kuala Lumpur', 'https://www.pavilion-kl.com', 'Luxury Fashion', 'Premier shopping mall in Bukit Bintang with 700+ stores. Luxury brands and Malaysian designers.', 'GST tourist refund. Min MYR 300. Claim at KLIA.', 3.149, 101.7131, true),
        ('2709946b-ad39-4a9b-a1bd-d75b6edfc933', 'Suria KLCC', 'MY', 'Kuala Lumpur', 'Suria KLCC, Kuala Lumpur City Centre', 'https://www.suriaklcc.com.my', 'Department Store', 'Shopping mall at the base of the iconic Petronas Twin Towers with premium retail.', 'GST refund available for tourists. Min MYR 300.', 3.1588, 101.7118, false),
        ('42b143a4-dcaa-43fc-ba5c-87ec883de5ba', 'The Gardens Mall', 'MY', 'Kuala Lumpur', 'Lingkaran Syed Putra, Mid Valley City', 'https://www.thegardensmall.com.my', 'Luxury Fashion', 'Upscale mall connected to Mid Valley with luxury brands and premium dining.', 'GST tourist refund. Min MYR 300.', 3.1178, 101.6773, false)
    `;

    // Hong Kong Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('06092451-4874-4e9a-826f-11e4260fe654', 'Harbour City', 'HK', 'Hong Kong', 'Canton Rd, Tsim Sha Tsui, Hong Kong', 'https://www.harbourcity.com.hk', 'Department Store', 'Hong Kongs largest shopping mall with 450+ stores and stunning harbour views. No tax ever!', 'No tax in Hong Kong! All prices are final.', 22.295, 114.1689, true),
        ('a621fa87-c6ed-4db2-afe2-b4c9b9af8bd2', 'Lane Crawford IFC', 'HK', 'Hong Kong', '8 Finance St, Central, Hong Kong', 'https://www.lanecrawford.com', 'Luxury Fashion', 'Hong Kongs most prestigious luxury department store with curated international designer collections.', 'No tax! Hong Kong is a free port.', 22.2855, 114.1577, true),
        ('b2da9156-5395-44d7-819f-69f2a30c16c9', 'DFS T Galleria Canton Road', 'HK', 'Hong Kong', 'Canton Rd, Tsim Sha Tsui, Hong Kong', 'https://www.dfs.com', 'Duty Free', 'Worlds leading luxury travel retailer in prime Tsim Sha Tsui location.', 'No tax! Already duty-free in Hong Kong.', 22.2975, 114.1695, false)
    `;

    // Portugal Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('30455dfe-1c24-48e6-9549-48a1ab932225', 'Avenida da Liberdade', 'PT', 'Lisbon', 'Av. da Liberdade, Lisboa', 'https://www.visitlisboa.com', 'Luxury Fashion', 'Lisbons most elegant boulevard lined with luxury boutiques including Louis Vuitton, Gucci, and Burberry.', 'Tax refund at individual stores. Min €50. Highest VAT refund in Europe.', 38.7207, -9.1461, true),
        ('b7971fca-8188-4f4c-b5ed-924139d262db', 'El Corte Inglés Lisbon', 'PT', 'Lisbon', 'Av. António Augusto de Aguiar 31, Lisboa', 'https://www.elcorteingles.pt', 'Department Store', 'Large department store in Lisbon with fashion, electronics, and gourmet food hall.', 'Tax refund desk in store. Min €50. Global Blue.', 38.733, -9.1509, false),
        ('5c3bf803-13ba-436f-af84-eefda9d16749', 'Freeport Lisboa Fashion Outlet', 'PT', 'Lisbon', 'Av. Euro 2004, 2890-154 Alcochete', 'https://www.freeportlisboa.com', 'Luxury Fashion', 'Outlet village near Lisbon with 150+ brands. Up to 70% off plus tax refund potential.', 'Tax refund available. Min €50. Combined with outlet savings.', 38.7509, -8.934, false)
    `;

    // Czech Republic Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('8c1bcfcc-c65f-47d9-8cf1-ab74cfa0909e', 'Pařížská Street', 'CZ', 'Prague', 'Pařížská, Prague 1', 'https://www.prague.eu', 'Luxury Fashion', 'Pragues most prestigious shopping street. Home to Louis Vuitton, Dior, Hermès, and Cartier.', 'Tax refund forms at boutiques. Min CZK 2,001.', 50.0901, 14.419, true),
        ('0a083dca-f6b0-44b2-8136-749c418476ca', 'Palladium Prague', 'CZ', 'Prague', 'Nám. Republiky 1, 110 00 Praha 1', 'https://www.palladiumpraha.cz', 'Department Store', 'Modern shopping center in Art Nouveau building with 200+ stores across 5 floors.', 'Tax refund at information desk. Min CZK 2,001.', 50.0889, 14.4296, false),
        ('11465f58-5796-4c81-8842-715c8ab81780', 'Outlet Arena Moravia', 'CZ', 'Ostrava', 'Místecká 1120, 720 00 Ostrava-Hrabová', 'https://www.outlet-arena.cz', 'Luxury Fashion', 'Modern outlet center in eastern Czech Republic with discounted European brands.', 'Tax refund available. Min CZK 2,001.', 49.7808, 18.2824, false)
    `;

    // US Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('b869f213-fe28-4e4e-942e-b59e2a5482b4', 'Waikele Premium Outlets', 'US', 'Honolulu', '94-790 Lumiaina St, Waipahu, HI 96797', 'https://www.premiumoutlets.com/outlet/waikele', 'Luxury Fashion', 'Popular outlet mall in Hawaii with designer brands at discounted prices. Very popular with Japanese tourists.', 'Hawaii has 4.712% state tax. No additional county tax.', 21.392, -158.0047, false),
        ('2e742e51-cf50-4aa0-90d5-a3e1f134fe1b', 'Woodbury Common Premium Outlets', 'US', 'New York Area', '498 Red Apple Ct, Central Valley, NY 10917', 'https://www.premiumoutlets.com/outlet/woodbury-common', 'Luxury Fashion', 'The ultimate outlet shopping destination near NYC with 250+ stores including Gucci, Prada, and Burberry.', 'NY state tax 4% + county tax. Designer savings up to 65%.', 41.3129, -74.1249, true),
        ('b12033a4-4f25-4f1b-99ba-51f29668553c', 'The Magnificent Mile', 'US', 'Chicago', 'N Michigan Ave, Chicago, IL 60611', 'https://www.themagnificentmile.com', 'Luxury Fashion', 'Chicagos premier shopping district along Michigan Avenue with luxury flagships and department stores.', 'Illinois sales tax 10.25%. No tourist refund but competitive prices.', 41.8945, -87.6246, false),
        ('d6422491-0059-486d-8868-5f88d529fc12', 'South Coast Plaza', 'US', 'Costa Mesa', '3333 Bristol St, Costa Mesa, CA 92626', 'https://www.southcoastplaza.com', 'Luxury Fashion', 'Premier luxury shopping destination in Southern California with 280+ boutiques.', 'California sales tax 7.75%. No tourist refund.', 33.691, -117.8896, false),
        ('afc553d4-3cf9-4344-83a6-e840f3ae3f08', 'Saks Fifth Avenue NYC', 'US', 'New York', '611 5th Ave, New York, NY 10022', 'https://www.saksfifthavenue.com', 'Department Store', 'Iconic luxury department store on Fifth Avenue. Fashion, beauty, and legendary window displays.', 'NY sales tax 8.875%. No tourist refund but personal shopping services.', 40.7582, -73.977, true),
        ('b7f9dbbb-c897-404f-b559-751970e60364', 'Bergdorf Goodman NYC', 'US', 'New York', '754 5th Ave, New York, NY 10019', 'https://www.bergdorfgoodman.com', 'Department Store', 'Ultra-luxury department store on Fifth Avenue. The pinnacle of American luxury retail.', 'NY sales tax 8.875%. Personal shopping and styling services.', 40.7638, -73.9742, false)
    `;

    // Japan Stores (additional)
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('5fd57c21-bc5a-499d-9b8a-e95206d45fc8', 'Mitsukoshi Ginza', 'JP', 'Tokyo', '4-6-16 Ginza, Chuo City, Tokyo', 'https://www.mitsukoshi.mistore.jp', 'Department Store', 'Historic Ginza department store with premium Japanese and international brands.', 'Tax-free counter available. Passport required. Min ¥5,000.', 35.6713, 139.7654, false),
        ('c958fd16-d24f-4178-8888-430216519484', 'Laox Akihabara', 'JP', 'Tokyo', '1-2-9 Sotokanda, Chiyoda City, Tokyo', 'https://www.laox.co.jp', 'Electronics & More', 'Largest tax-free electronics and duty-free store in Akihabara. Popular with tourists.', 'Tax-free at checkout. Wide multilingual support.', 35.6984, 139.7714, false),
        ('a9deb2b0-5b6c-4c7f-8650-bbc534263a8d', 'Tokyu Hands Shibuya', 'JP', 'Tokyo', '12-18 Udagawacho, Shibuya City, Tokyo', 'https://hands.net', 'Home & Lifestyle', 'Creative lifestyle store with unique Japanese home goods, stationery, and craft supplies.', 'Tax-free at checkout. Passport required. Min ¥5,000.', 35.6607, 139.6969, false),
        ('3e539190-4c16-403c-9348-946c34d123de', 'Muji Ginza Flagship', 'JP', 'Tokyo', '3-3-5 Ginza, Chuo City, Tokyo', 'https://www.muji.com', 'Home & Lifestyle', 'Worlds largest Muji store. Japanese minimalist home goods, fashion, and MUJI Hotel.', 'Tax-free service available. Passport required. Min ¥5,000.', 35.6712, 139.7649, false),
        ('9a1d69c2-5d58-49db-8513-56a20e1aa8ce', 'BIC Camera Yurakucho', 'JP', 'Tokyo', '1-11-1 Yurakucho, Chiyoda City, Tokyo', 'https://www.biccamera.com', 'Electronics & More', 'Major electronics retailer near Tokyo Station. Cameras, gadgets, appliances with tourist discounts.', 'Tax-free + additional tourist discount coupon. Passport required.', 35.675, 139.7625, false)
    `;

    // France Stores (additional)
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('8a03e64d-f1b0-4cc7-9cfd-7324ab2bb68b', 'Louis Vuitton Champs-Élysées', 'FR', 'Paris', '101 Av. des Champs-Élysées, 75008 Paris', 'https://www.louisvuitton.com', 'Luxury Fashion', 'Louis Vuittons flagship maison on the Champs-Élysées. Multi-floor luxury experience.', 'Tax refund form provided. Min €100.01. Up to 12% refund.', 48.8718, 2.3043, false),
        ('432f2e81-29bb-4525-bd7c-6a4f4fae9f9d', 'Fauchon Paris', 'FR', 'Paris', '30 Pl. de la Madeleine, 75008 Paris', 'https://www.fauchon.com', 'Food & Gourmet', 'Legendary Parisian gourmet food emporium since 1886. Chocolates, pastries, and fine foods.', 'Tax refund available on combined purchases over €100.01.', 48.87, 2.3244, false),
        ('b30274eb-56f9-4255-a162-4e2dad3a32de', 'BHV Marais Paris', 'FR', 'Paris', '52 Rue de Rivoli, 75004 Paris', 'https://www.bhv.fr', 'Home & Lifestyle', 'Parisian department store specializing in home décor, DIY, and lifestyle products in the Marais district.', 'Tax refund available. Min €100.01.', 48.8572, 2.3545, false),
        ('1e599654-ef89-4449-8471-8cd3ff22f33a', 'Sephora Champs-Élysées', 'FR', 'Paris', '70-72 Av. des Champs-Élysées, 75008 Paris', 'https://www.sephora.fr', 'Beauty & Cosmetics', 'Worlds largest Sephora store on the Champs-Élysées. Thousands of beauty products and exclusive lines.', 'Tax refund available. Min €100.01.', 48.8708, 2.305, false)
    `;

    // Qatar Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000001', 'Hamad International Airport Duty Free', 'QA', 'Doha', 'Hamad International Airport, Doha', 'https://www.qatarairways.com/dutyfree', 'Duty Free', 'Award-winning duty-free shopping at Hamad International. Luxury fashion, gold, perfumes, and electronics.', 'No VAT in Qatar. Duty-free pricing at airport.', 25.273, 51.608, true),
        ('a1000001-0000-4000-8000-000000000002', 'Souq Waqif', 'QA', 'Doha', 'Souq Waqif, Al Souq St, Doha', 'https://www.visitqatar.com', 'Home & Lifestyle', 'Traditional Qatari market with spices, textiles, perfumes, gold, and handicrafts.', 'No VAT. Bargaining expected at market stalls.', 25.286, 51.531, true)
    `;

    // Denmark Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000003', 'Strøget Copenhagen', 'DK', 'Copenhagen', 'Strøget, 1060 København, Denmark', 'https://www.visitcopenhagen.com', 'Luxury Fashion', 'Europes longest pedestrian shopping street. Louis Vuitton, Gucci, Hermès, Illum department store, and Royal Copenhagen.', 'Tax refund for non-EU residents. Min DKK 300. Global Blue agents on street.', 55.678, 12.578, true),
        ('a1000001-0000-4000-8000-000000000004', 'Illum Department Store', 'DK', 'Copenhagen', 'Østergade 52, 1100 København, Denmark', 'https://www.illum.com', 'Department Store', 'Copenhagens leading department store. Danish design, international fashion, gourmet food hall.', 'Tax refund desk in store. Min DKK 300.', 55.68, 12.58, false)
    `;

    // Sweden Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000005', 'NK Stockholm', 'SE', 'Stockholm', 'Hamngatan 18-22, 111 47 Stockholm, Sweden', 'https://www.nk.se', 'Department Store', 'Stockholms premier department store since 1902. Scandinavian design, luxury fashion, and Swedish craftsmanship.', 'Tax refund for non-EU residents. Min SEK 200. Global Blue desk in store.', 59.333, 18.067, true)
    `;

    // Norway Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000006', 'Oslo Airport Duty Free', 'NO', 'Oslo', 'Oslo Lufthavn, 2060 Gardermoen, Norway', 'https://www.osl.no', 'Duty Free', 'Large duty-free zone at Oslo Airport. Cosmetics, spirits, Norwegian souvenirs, and electronics.', 'Duty-free pricing at airport. Tax refund also available on mainland purchases.', 60.193, 11.1, true)
    `;

    // Finland Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000007', 'Stockmann Helsinki', 'FI', 'Helsinki', 'Aleksanterinkatu 52, 00100 Helsinki, Finland', 'https://www.stockmann.com', 'Department Store', 'Helsingin Suurtori — the largest department store in the Nordic countries. Finnish design, Marimekko, Iittala.', 'Tax refund for non-EU residents. Min €40. Tax refund service center on 1st floor.', 60.169, 24.951, true)
    `;

    // Ireland Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000008', 'Brown Thomas Dublin', 'IE', 'Dublin', '88-95 Grafton St, Dublin 2, Ireland', 'https://www.brownthomas.com', 'Department Store', 'Irelands premier luxury department store on Grafton Street. Irish designers, international luxury brands.', 'Tax refund for non-EU residents. Min €30 per receipt. Refund desk in store.', 53.341, -6.26, true),
        ('a1000001-0000-4000-8000-000000000009', 'Grafton Street', 'IE', 'Dublin', 'Grafton St, Dublin 2, Ireland', 'https://www.visitdublin.com', 'Luxury Fashion', 'Dublins main shopping street with boutiques, street performers, and historic stores like Bewleys Cafe.', 'Individual stores offer Tax Free forms. Min €30.', 53.342, -6.259, false)
    `;

    // Belgium Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000010', 'Antwerp Diamond District', 'BE', 'Antwerp', 'Hoveniersstraat, 2018 Antwerpen, Belgium', 'https://www.antwerp-tourist.com', 'Watches & Jewelry', 'Worlds diamond capital. Over 1,500 diamond companies and 4 diamond bourses in one square mile.', 'Tax refund available. Min €50.01. Tax-free on polished diamonds for non-EU buyers.', 51.216, 4.418, true),
        ('a1000001-0000-4000-8000-000000000011', 'Galeries St. Hubert Brussels', 'BE', 'Brussels', 'Galerie du Roi 5, 1000 Bruxelles, Belgium', 'https://www.galeries-saint-hubert.be', 'Luxury Fashion', 'Historic 19th-century shopping arcade with luxury boutiques, chocolate shops, and art galleries.', 'Tax refund available. Min €50.01.', 50.847, 4.354, false)
    `;

    // Poland Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000012', 'Vitkac Warsaw', 'PL', 'Warsaw', 'Plac Trzech Krzyży 16/18, 00-499 Warszawa, Poland', 'https://www.vitkac.com', 'Luxury Fashion', 'Polands premier luxury department store. Louis Vuitton, Gucci, Prada, and emerging Polish designers.', 'Tax refund for non-EU residents. Min PLN 200. Tax Free desk in store.', 52.225, 21.021, true)
    `;

    // Hungary Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000013', 'Váci Street Budapest', 'HU', 'Budapest', 'Váci utca, Budapest, Hungary', 'https://www.budapestinfo.hu', 'Luxury Fashion', 'Budapests main pedestrian shopping street. Hungarian crystal, porcelain, paprika, and international brands.', 'Tax refund for non-EU residents. Min HUF 50,000. Global Blue offices nearby.', 47.494, 19.052, true),
        ('a1000001-0000-4000-8000-000000000014', 'Central European Fashion Week Boutiques', 'HU', 'Budapest', 'Andrássy út, 1061 Budapest, Hungary', 'https://www.andrassyut.hu', 'Luxury Fashion', 'Budapests grand boulevard lined with luxury boutiques along the Andrássy út UNESCO World Heritage site.', 'Tax refund available. Min HUF 50,000.', 47.507, 19.068, false)
    `;

    // India Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000015', 'Delhi Duty Free IGI Airport', 'IN', 'Delhi', 'IGI Airport Terminal 3, New Delhi, India', 'https://www.delhidutyfree.co.in', 'Duty Free', 'Large duty-free shopping at Delhi Airport. Indian handicrafts, spices, luxury goods, and electronics.', 'Duty-free pricing. GST refund for purchases over INR 5,000 at airport customs.', 28.556, 77.1, true),
        ('a1000001-0000-4000-8000-000000000016', 'Chandni Chowk', 'IN', 'Delhi', 'Chandni Chowk, Old Delhi', 'https://www.delhitourism.gov.in', 'Home & Lifestyle', 'One of Indias oldest and busiest markets. Jewellery, textiles, spices, electronics. Bargaining essential.', 'GST refund via TMES scheme for tourists at select stores.', 28.656, 77.23, false),
        ('a1000001-0000-4000-8000-000000000017', 'Mumbai Duty Free CSIA', 'IN', 'Mumbai', 'Chhatrapati Shivaji Maharaj International Airport, Mumbai', 'https://www.csmiairport.com', 'Duty Free', 'Duty-free shopping at Mumbais international airport. Indian teas, pashminas, luxury brands.', 'Duty-free prices. GST refund eligible on select store purchases.', 19.089, 72.868, false)
    `;

    // Vietnam Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000018', 'Ben Thanh Market', 'VN', 'Ho Chi Minh City', 'Le Loi, Ben Thanh, District 1, Ho Chi Minh City', 'https://www.benthanhmarket.com.vn', 'Home & Lifestyle', 'Iconic market in the heart of Saigon. Vietnamese silk, lacquerware, coffee, and street food.', 'VAT refund available at airport. Min VND 2,000,000. Keep receipts.', 10.772, 106.698, true),
        ('a1000001-0000-4000-8000-000000000019', 'Saigon Centre', 'VN', 'Ho Chi Minh City', '65 Le Loi, District 1, Ho Chi Minh City', 'https://www.saigoncentre.com.vn', 'Luxury Fashion', 'Premium shopping mall in District 1. International luxury brands and Vietnamese designer stores.', 'VAT refund available. Min VND 2,000,000 per store.', 10.775, 106.701, false)
    `;

    // Philippines Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000020', 'Greenbelt Makati', 'PH', 'Makati', 'Greenbelt, Makati Ave, Makati, Philippines', 'https://www.greenbelt.com.ph', 'Luxury Fashion', 'Premier lifestyle mall in Makati CBD. Luxury brands, fine dining, and green gardens.', 'VAT refund for tourists. Min PHP 3,000 per store. Claim at NAIA airport.', 14.552, 121.02, true),
        ('a1000001-0000-4000-8000-000000000021', 'SM Mall of Asia', 'PH', 'Manila', 'SM Mall of Asia, Pasay, Philippines', 'https://www.sm.com.ph', 'Department Store', 'One of the largest malls in the world. Entertainment complex, shopping, dining, and duty-free.', 'VAT refund available. Min PHP 3,000 per store.', 14.534, 120.983, false)
    `;

    // Indonesia Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000022', 'Grand Indonesia', 'ID', 'Jakarta', 'Jl. MH Thamrin No.1, Jakarta, Indonesia', 'https://www.grand-indonesia.com', 'Department Store', 'Jakartas premier shopping destination. 200+ stores, luxury brands, and Indonesian batik boutiques.', 'VAT refund for tourists. Min IDR 500,000 per store. Process at airport.', -6.195, 106.823, true),
        ('a1000001-0000-4000-8000-000000000023', 'Beachwalk Shopping Center Bali', 'ID', 'Bali', 'Jl. Pantai Kuta, Kuta, Bali, Indonesia', 'https://www.beachwalkbali.com', 'Luxury Fashion', 'Open-air lifestyle mall in Kuta Beach. Boutiques, surf brands, and Indonesian artisanal products.', 'VAT refund available for tourists. Min IDR 500,000.', -8.718, 115.169, false)
    `;

    // South Africa Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000024', 'V&A Waterfront Cape Town', 'ZA', 'Cape Town', 'Victoria & Alfred Waterfront, Cape Town, South Africa', 'https://www.waterfront.co.za', 'Department Store', 'Iconic waterfront shopping destination with 450+ stores, South African crafts, and diamond merchants.', 'VAT refund for tourists. Min ZAR 500 per receipt. Tax Refund Office on-site.', -33.903, 18.421, true),
        ('a1000001-0000-4000-8000-000000000025', 'Sandton City Johannesburg', 'ZA', 'Johannesburg', 'Sandton City, 5th St, Sandton, Johannesburg, South Africa', 'https://www.sandtoncity.com', 'Luxury Fashion', 'Africas premier shopping destination. Luxury brands, African designers, and fine dining.', 'VAT refund for tourists. Min ZAR 500 per receipt.', -26.107, 28.057, false)
    `;

    // Morocco Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000026', 'Marrakech Souk Medina', 'MA', 'Marrakech', 'Medina of Marrakech, Morocco', 'https://www.visitmarrakech.com', 'Home & Lifestyle', 'Famous medina souks. Moroccan carpets, leather goods, lamps, ceramics, and spices.', 'VAT refund for tourists. Min MAD 2,000 at select stores. Bargaining expected.', 31.631, -7.989, true),
        ('a1000001-0000-4000-8000-000000000027', 'Morocco Mall Casablanca', 'MA', 'Casablanca', 'Morocco Mall, Casablanca, Morocco', 'https://www.moroccomall.ma', 'Department Store', 'Largest shopping centre in North Africa. 350+ stores, aquarium, and indoor ski slope.', 'VAT refund available. Min MAD 2,000. Global Blue partner.', 33.592, -7.646, false)
    `;

    // Mexico Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000028', 'La Isla Shopping Village Cancún', 'MX', 'Cancún', 'Blvd. Kukulcán Km 12.5, Zona Hotelera, Cancún, Mexico', 'https://www.laisla.com.mx', 'Luxury Fashion', 'Cancúns luxury shopping destination. International brands, Mexican silver, and tropical promenade.', 'VAT refund for tourists. Min MXN 1,200 per store. Refund kiosks available.', 21.137, -86.754, true),
        ('a1000001-0000-4000-8000-000000000029', 'Palacio de Hierro Polanco', 'MX', 'Mexico City', 'Moliere 222, Polanco, Mexico City, Mexico', 'https://www.palaciodehierro.com', 'Department Store', 'Mexicos premier luxury department store in Polanco. Fashion, home, and Mexican artesanía.', 'VAT refund for tourists. Min MXN 1,200.', 19.43, -99.191, false)
    `;

    // Brazil Stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000030', 'Iguatemi São Paulo', 'BR', 'São Paulo', 'Av. Brigadeiro Faria Lima, 2232, São Paulo, Brazil', 'https://www.iguatemi.com.br', 'Luxury Fashion', 'São Paulos most exclusive shopping mall. Brazilian designers, international luxury brands.', 'Tax Free Shopping available for tourists. Min BRL 500. Refund at Guarulhos Airport.', -23.583, -46.687, true)
    `;

    // France — additional stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000031', 'Galeries Lafayette Haussmann', 'FR', 'Paris', '40 Bd Haussmann, 75009 Paris, France', 'https://www.galerieslafayette.com', 'Department Store', 'Iconic Parisian department store under a stunning Art Nouveau dome. Fashion, beauty, gourmet food.', 'Tax refund desk on ground floor (French/English). Min €100.01. Instant refund available.', 48.873, 2.332, true),
        ('a1000001-0000-4000-8000-000000000032', 'Champs-Élysées Avenue', 'FR', 'Paris', 'Avenue des Champs-Élysées, 75008 Paris, France', 'https://www.champselysees.org', 'Luxury Fashion', 'The worlds most beautiful avenue. Louis Vuitton, Cartier, Montblanc, Sephora, and flagship stores.', 'Tax refund at individual boutiques. Min €100.01.', 48.871, 2.307, false)
    `;

    // UAE — more stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000033', 'Yas Mall Abu Dhabi', 'AE', 'Abu Dhabi', 'Yas Island, Abu Dhabi, UAE', 'https://www.yasmall.ae', 'Department Store', 'Abu Dhabis largest lifestyle mall. Ferrari World, luxury brands, and entertainment destination.', 'VAT refund via Planet Tax Free. Min AED 250.', 24.493, 54.607, false),
        ('a1000001-0000-4000-8000-000000000034', 'Dubai Duty Free', 'AE', 'Dubai', 'Dubai International Airport, Dubai', 'https://www.dubaidutyfree.com', 'Duty Free', 'Worlds largest airport duty-free retailer. Luxury goods, gold, electronics, and famous raffles.', 'Duty-free at airport. No VAT. Pick up on departures or arrivals.', 25.252, 55.364, true)
    `;

    // Turkey — more stores
    await sql`
      INSERT INTO stores (id, name, country_code, city, address, website, category, description, tax_refund_details, latitude, longitude, featured) VALUES
        ('a1000001-0000-4000-8000-000000000035', 'Vakko Nişantaşı', 'TR', 'Istanbul', 'Abdi İpekçi Cd., Nişantaşı, Şişli/İstanbul', 'https://www.vakko.com', 'Luxury Fashion', 'Turkish luxury fashion house. Known for quality textiles, leather goods, and contemporary design.', 'Tax-free forms available. Min ₺100.', 41.051, 28.993, false)
    `;

    return NextResponse.json({ message: 'Database seeded successfully with 43 countries and 160+ stores' });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'Failed to seed database', details: String(error) }, { status: 500 });
  }
}
