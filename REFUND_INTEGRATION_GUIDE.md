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

## Integration with Global Blue

### Option A: Global Blue API (Recommended)
1. **Apply for partnership**: https://www.globalblue.com/business/partners
2. Get API credentials (API key, merchant ID, store tokens)
3. When a user submits a refund request in the app:
   - Call Global Blue's `POST /transactions` to create a digital refund
   - Pass: purchase_amount, currency, store_id, passport_number, full_name, bank_iban
   - Global Blue returns a transaction_id
   - Store the transaction_id in `partner_refund_id`
4. Webhook callback: Global Blue sends status updates to a webhook endpoint
   - Create `POST /api/webhooks/global-blue` in the app
   - Update refund_requests.status based on webhook payload

### Option B: Planet Payment API
1. **Apply for partnership**: https://www.planetpayment.com/business
2. Similar flow to Global Blue

### Option C: Country-Specific Digital Tax Refund Systems
| Country | System | Notes |
|---------|--------|-------|
| France | PABLO (Paiement Anti-crédit) | Digital customs stamp, no paper needed |
| Spain | DIVA (Documento de Ingreso de Venta) | Digital tax refund kiosks |
| Korea | KIOSK Instant Refund | Instant refund at in-store kiosks |
| Japan | Japan Tax-Free System | QR-based, passport scan |
| Germany | Digital Tax Free at Customs | Mobile app with e-signature |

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
