# Public website and enquiry-system setup

This repository builds a static public-facing club website. It does not include member, BOD, or administration login/dashboard portals.

## Local development

```bash
npm ci
npm run dev
```

## Public website build

```bash
npm run build
```

The generated static site is written to `out/`. Publish the contents of that directory to Cloudflare Pages or another static host.

## Public enquiry function

The public enquiry form is handled by the Supabase Edge Function `submit-enquiry`. Deploy only that function:

```bash
npx supabase functions deploy submit-enquiry --no-verify-jwt
```

Configure the function's server-side secrets in Supabase:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `NOTIFY_EMAIL_TO`
- `ALLOWED_ORIGINS`
- `IP_HASH_SALT`

Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never expose the service-role key or Resend key in browser code, `.env.local`, `.env.production`, or static hosting environment variables.

The browser build needs only:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

For full enquiry setup and testing instructions, see `SETUP_ENQUIRY_SYSTEM.md`.

## Database migration note

The `supabase/migrations` directory retains historical database migrations from the earlier version of this project. This public-only frontend no longer uses member/admin authentication or dashboards. Do not apply historical member-portal migrations to a new Supabase project as part of setting up the public website.
