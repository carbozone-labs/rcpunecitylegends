# Rotaract Club of Pune City Legends — Public Website

This repository contains the **public-facing club website only**. Private administration, BOD/office-bearer, member login, and dashboard portals have been removed from the frontend codebase.

## Public pages

- Home
- Our Story
- Meet the Legends (public team and leadership information)
- Events and event detail pages
- Partners
- Collaborations
- Journey
- Manifesto
- Contact
- Join Us

Public enquiry forms remain available and continue to use the Supabase `submit-enquiry` Edge Function.

## Tech stack

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS
- Framer Motion
- Supabase Edge Function for public enquiries
- Static export for Cloudflare Pages, GitHub Pages, or cPanel static hosting

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The static website is generated in `out/`.

## Public enquiry configuration

Create `.env.local` for local development (and set the same variables in your hosting provider for builds):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

These are the only browser-side Supabase values required by the public enquiry form. Never put a Supabase service-role key or other server secret in a `NEXT_PUBLIC_` variable.

Deploy the `submit-enquiry` Supabase Edge Function separately and configure its required server-side secrets as described in `docs/deployment/SETUP_ENQUIRY_SYSTEM.md`.

## Removed from this public-only version

- `/admin` and `/board-admin` routes, logins, layouts, and dashboards
- `/members`, `/member-login`, and `/member-dashboard` routes and member dashboards
- Legend Zone prototype/dashboard
- Private portal UI, browser authentication adapter, and BOD provisioning scripts

The public team page may still display publicly approved leadership/BOD information. Only their private accounts and dashboards have been removed.

## Static hosting

The project uses `output: "export"` and `trailingSlash: true`. Run `npm run build`, then publish the **contents** of `out/` to your static host. For Cloudflare Pages, use the Next.js static export output directory `out`.
