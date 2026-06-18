# 🛍️ Tax Free Shopping App

## High-Level Strategy and Goal

A luxury-themed Progressive Web App that helps international travelers discover tax-free shopping stores worldwide and process their VAT refunds digitally — no airport queues required.

**Target Users:** International travelers looking to maximize tax-free shopping opportunities.
**Design Philosophy:** Luxury & minimal — dark tones, gold accents, premium feel inspired by high-end retail.

## Features

### Tax-Free Store Discovery
- Browse **106 tax-free stores** across **42 countries**
- Search, filter by country, city, and category (7 types)
- Country detail pages with VAT rates and tax refund info
- Favorites and visited store tracking
- **Searchable country selector** — type to filter 42 countries instantly

### Digital Tax Refund System 🆕
- Submit tax refund requests directly in the app
- Link purchases to stores in our directory
- Enter passport details and bank account (IBAN/SWIFT)
- **AES-256-GCM encryption** on all sensitive data (passport, bank details)
- Refund status tracking: draft → submitted → processing → approved → paid → rejected
- Ready for Global Blue / Planet Payment API integration

### Security 🔒
- NextAuth Google OAuth authentication
- Zod input validation on all API endpoints
- Content-Security-Policy headers
- AES-256-GCM encrypted passport numbers and bank IBANs at rest
- Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options enabled

## Pages

| Page | Description |
|------|-------------|
| 🏠 **Home** | Stats dashboard, featured stores |
| 🌍 **Explore** | Search, filter by category/country/city, store grid |
| 🏳️ **Country Detail** | VAT rate, tax refund info, stores per country |
| 🏬 **Store Detail** | Full info, website link, favorite/visited |
| 💰 **Refunds** 🆕 | Submit tax refund requests, track status |
| ❤️ **Favorites** | Saved stores grouped by country |
| 👤 **Profile** | Editable user info, stats, sign-in required |

## Database

**7 tables** (PostgreSQL via Neon):
- `countries` (42 countries with VAT rates, refund info)
- `stores` (106 stores with merchant_id for partner integration)
- `user_profiles`, `user_favorites`, `user_visited`
- `refund_requests` (encrypted passport/bank fields, status tracking)

**Store Categories:** Luxury Fashion, Department Store, Beauty & Cosmetics, Watches & Jewelry, Electronics & More, Food & Gourmet, Home & Lifestyle

## Environment Variables

```env
DATABASE_URL=postgresql://...
AUTH_SECRET=genera...n
ENCRYPTION_KEY=your_32_byte_hex_key  # Generate: openssl rand -hex 32
```

## Getting Started

```bash
# Install
npm install

# Setup database
curl http://localhost:3000/api/setup
curl http://localhost:3000/api/seed

# Run dev
npm run dev
```

## Architecture

| Decision | Rationale |
|----------|-----------|
| **Manual country selection** | Most reliable, no geo API dependency |
| **PostgreSQL (Neon)** | Relational model fits countries→stores→refunds |
| **SWR for data fetching** | Automatic caching, revalidation, optimistic UI |
| **Gold/amber theme** | Consistent luxury feel via CSS variables |
| **Server-side filtering** | Query params for efficient DB queries |
| **AES-256-GCM encryption** | Passport/bank data encrypted before storage |
| **Ready for partner API** | merchant_id + refund_partner fields on stores |

## Partner Integration

See `REFUND_INTEGRATION_GUIDE.md` for details on connecting Global Blue or Planet Payment.
