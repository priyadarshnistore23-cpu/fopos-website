# Funding One Place One Solution

A deployable Next.js + Supabase starter for a loan application, customer tracking,
business connector lead/payout management, bank-rate comparison, and admin follow-up portal.

## Important
This is a starter implementation, not a published live website. To make it live you must:
1. Create a Supabase project and run `supabase/schema.sql`.
2. Configure the environment variables in `.env.local`.
3. Deploy this repository to Vercel (or another Node.js host).
4. Configure authentication, email/SMS OTP provider, domain, and notification permissions.

No WhatsApp Business API is required. Follow-up reminders are shown in the admin dashboard.
Browser notifications are optional and require the user's permission and an active browser session.
Automatic bank ROI collection is intentionally not represented as guaranteed: bank rates must be
sourced from official published pages/feeds and verified. This starter supports admin-managed rates
and records their source and last-verified date.

## Run locally
- Node.js 20+
- `npm install`
- Copy `.env.example` to `.env.local` and fill values
- `npm run dev`

## Roles
- `admin`: all records and settings
- `connector`: only own leads and payouts
- `customer`: only own loan applications

Use Supabase Auth. Set each user's `role` in `profiles` after registration. Public signup is
not automatically granted admin or connector privileges.
