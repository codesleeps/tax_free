# 🛍️ Tax Free Shopping App

## High-Level Strategy and Goal

A luxury-themed Progressive Web App that helps international travelers discover tax-free shopping stores worldwide. Users manually select their travel destination country and instantly see curated tax-free stores with direct links, tax refund instructions, and the ability to save favorites and track visited stores.

**Target Users:** International travelers looking to maximize tax-free shopping opportunities.
**Design Philosophy:** Luxury & minimal — dark tones, gold accents, premium feel inspired by high-end retail.

## Changes Implemented

### v1.0 — Initial Build

**Database (PostgreSQL via Neon):**
- 5 tables: `countries`, `stores`, `user_profiles`, `user_favorites`, `user_visited`
- Seeded with **20 countries** and **88 stores** across **8 categories**
- Categories: Luxury Fashion, Department Store, Beauty & Cosmetics, Watches & Jewelry, Electronics & More, Duty Free, Food & Gourmet, Home & Lifestyle
- Countries covered: Japan, France, Italy, UK, Germany, Spain, South Korea, Thailand, UAE, Singapore, Australia, Switzerland, Netherlands, Austria, Turkey, Malaysia, Hong Kong, Portugal, Czech Republic, USA

**Design & Theme:**
- Luxury gold accent theme (amber-500) throughout the app
- Georgia serif font for headings
- Gold border glow on hover for cards
- Light and dark mode support
- Fully mobile responsive

**Pages:**
- 🏠 **Home** — Hero section, country selector, featured stores, global stats
- 🌍 **Explore** — Search, filter by category/country/city, full store grid
- 🏳️ **Country Detail** (`/explore/[code]`) — Country info, VAT rate, tax refund details, stores
- 🏬 **Store Detail** (`/store/[id]`) — Full info, Google Maps link, website link, favorite/visited toggles
- ❤️ **Favorites** — Saved stores grouped by country
- 👤 **Profile** — Editable user info, avatar, stats

**API Routes (10 endpoints):**
- Countries, Stores (with filtering), Store detail, Profile (CRUD), Favorites (CRUD), Visited, Stats
- **AI Agent APIs:** `/api/shops`, `/api/shops/search?q=query`, `/api/agent/shops` — structured endpoints for AI agents to query available shops with filters, search, and metadata

**Navigation:**
- 4-tab sidebar: Home, Explore, Favorites, Profile

**Tests:**
- 40 unit tests across 6 test suites, all passing

## Upcoming Features

- **Store Image Uploads** — Cloudinary integration for store photos via upload widget
- **Google OAuth** — NextAuth integration for user authentication
- **Store Reviews** — User ratings and reviews for stores
- **Offline Support** — PWA service worker for offline browsing
- **Push Notifications** — Inngest integration for travel reminders
- **Multi-language Support** — i18n for Japanese, Chinese, and European languages
- **Currency Converter** — Real-time exchange rates for price comparisons

## Architecture and Technical Decisions

| Decision | Rationale |
|----------|-----------|
| **Manual country selection** (no geo API) | Most reliable, no external API dependency, works offline |
| **PostgreSQL** for all data | Relational model fits countries→stores→favorites well |
| **SWR for data fetching** | Automatic caching, revalidation, and optimistic UI |
| **Gold/amber theme via CSS variables** | Consistent luxury feel, easy to customize |
| **Server-side filtering** | Query params passed to API routes for efficient DB queries |
| **Email-based user identification** | Leverages org auth, no separate user auth needed |
| **Reusable StoreCard component** | Consistent UI across Home, Explore, and Favorites pages |
