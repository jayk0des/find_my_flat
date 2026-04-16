# FindMyFlat

FindMyFlat is a rental listing marketplace for Nigeria focused on trust, direct contact, and verified listings.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn-style UI components
- Supabase Auth (email/password, Google, Facebook, phone OTP)

## Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase Setup

1. Copy `.env.example` to `.env.local` and fill:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

2. In Supabase Auth providers, enable:
- Email
- Google
- Facebook
- Phone

3. In Supabase SQL Editor, run:
- `supabase/schema.sql`

4. Set redirect URL in Supabase Auth:
- `http://localhost:3000`

## Notifications Setup

1. Resend:
- Add `RESEND_API_KEY` to `.env.local`

2. Push:
- Add `ONESIGNAL_APP_ID` (or use Supabase Realtime + Web Push)

## Implemented Features

- Homepage workflow with search, categories, popular cities, and CTA
- Full search/filter page with sorting, amenities, map toggle, pagination
- Rich listing details, reviews, report listing, similar listings
- Messaging page with listing-linked chat and WhatsApp fallback
- Multi-step post-listing wizard with 5-photo minimum and quality checks
- Admin moderation dashboard with scam-price auto-flag and reports
- Agent dashboard with OTP gate, listing health score, renewal flow
- Pricing/monetization page
