# Tax Refund Partner Integration Guide

## Overview
The app has built-in support for digital tax refund processing. The refund system needs integration with a tax refund partner (Global Blue, Planet Payment, etc.) to process refunds directly to user bank accounts.

## Current Infrastructure (Already Built)

### Database
Table `refund_requests` with fields for:
- Purchase details (amount, currency, store, country)
- User identity (passport number, full name)
- Bank account (IBAN, SWIFT)
- Status tracking (draft → submitted → processing → approved → paid → rejected)
- Partner reference fields (refund_partner, partner_refund_id)

### API Endpoints
- `GET /api/refunds` — List user's refund requests
- `POST /api/refunds` — Create new refund request (expects auth)

### Frontend
- `/refunds` page with form and history
- Sidebar nav link added

## Integration with Planet Payment (Recommended)

Planet (https://www.weareplanet.com/vat-refund) is one of the world's leading tax refund providers, with:

- **Automated refunds** via digital kiosks at airports and departure points
- **Integrated backend** connected to all customs authorities worldwide
- **Self-service kiosks** reducing queue times (multilingual)
- **API/till integration** — auto-detects shopper eligibility from credit card
- **Shopper portal** — "Track my refund" for customers
- **PCI compliant** payment processing
- **All payment options** — Tax Free, DCC, currency conversion

### Integration Flow with Planet

1. **Apply for partnership**: https://www.weareplanet.com/contact-us
2. Get API credentials (API key, merchant ID per store, webhook secret)
3. Each registered store gets a `merchant_id` and `refund_partner = 'planet'`
4. When a user submits a refund request in the app:
   - Call Planet's API to create a digital refund transaction
   - Pass: `merchant_id`, `purchase_amount`, `currency`, `passport_number`, `full_name`, `bank_iban`
   - Planet returns a `transaction_id` → store in `partner_refund_id`
5. **Kiosk flow**: User gets a QR code in the app → scans at Planet airport kiosk → customs validated → refund sent to bank
6. **Fully digital flow** (France, Spain, Korea, etc.): No airport visit needed — customs validation happens digitally
7. **Webhook**: Planet sends status updates to `POST /api/webhooks/planet`
   - Statuses: `submitted` → `processing` → `approved` → `paid` → `rejected`
   - Update `refund_requests.status` accordingly

### Required Planet API Endpoints (to be implemented)

| Endpoint | Purpose |
|----------|---------|
| `POST /transactions` | Create refund transaction |
| `GET /transactions/{id}` | Check refund status |
| `POST /webhook` | Receive status updates |

### Countries Where Planet Operates Digital Tax Refund

- France (PABLO digital customs)
- Spain (DIVA kiosk)
- Italy (digital customs)
- Germany (digital customs app)
- South Korea (instant refund)
- Singapore (eTRS)
- Japan (in-store tax-free)
- UAE (Planet kiosks at airports)
- Thailand (VIP refund service)
- UK (digital at airports)

## Implementation Steps (Once Partner Onboarded)

1. Add partner API client library or HTTP calls to the refund submission flow
2. Create webhook endpoint at `/api/webhooks/global-blue`
3. Update refund status polling on the frontend
4. Add receipt photo upload (currently missing `receipt_image_url` support)
5. Add email notifications for status changes

## Countries That Support Full Digital Tax Refund (No Airport Queue)
- France (PABLO) — digital stamp at airport terminal
- Spain (DIVA) — digital kiosk at airport
- South Korea — instant refund at participating stores
- Singapore (eTRS) — digital at Changi Airport
- Japan — tax-free counter in-store
- Germany — digital customs app

For these countries, the app can guide users through the fully digital process directly.
