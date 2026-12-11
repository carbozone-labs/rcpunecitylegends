# Cloudflare Pages deployment (free static hosting)

This repository is the **public website only**. It is configured as a Next.js static export.
Cloudflare Pages serves the generated files; it does not run a Next.js Node server.

## 1. Create the Cloudflare Pages project

1. Sign in at https://dash.cloudflare.com/ (the Free plan is sufficient).
2. Open **Workers & Pages → Create application → Pages → Connect to Git**.
3. Connect GitHub and select this public-only repository.
4. Set the Pages project name to `rcpunecitylegends` if available. The expected free address is:
   `https://rcpunecitylegends.pages.dev`.
5. Set the production branch to `main`.
6. Configure the build:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Next.js (Static HTML Export), or None |
   | Root directory | `/` |
   | Build command | `npm run build` |
   | Build output directory | `out` |

## 2. Add only the two frontend variables

Before the first deployment, open **Settings → Environment variables** and add these under
Production. Add them under Preview too only if preview builds should use your Supabase project.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API Keys → anon/public or publishable key |

These values are public browser configuration, not secrets. Never use the Supabase service-role
key or a Supabase secret key here. `NEXT_PUBLIC_*` values are embedded into the static files at
build time, so set them before building and redeploy after changing them.

The `.env.example` file contains exactly these two variables. No domain purchase, custom domain,
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_PATH`, Worker, or OpenNext configuration is required.

## 3. If the Pages project name is unavailable

Cloudflare requires each `*.pages.dev` project name to be unique. If `rcpunecitylegends` is
already taken and you choose another name, update `DEFAULT_SITE_URL` in `src/lib/site.ts` to
the exact `https://<your-project-name>.pages.dev` URL, commit that change, and deploy again.
This keeps sitemap and robots metadata aligned with the actual public hostname.

## 4. Supabase enquiry backend (separate from website hosting)

The public enquiry form calls the Supabase Edge Function `submit-enquiry`. The two Cloudflare
variables configure the browser to reach Supabase, but they do not deploy or configure that
function. To make enquiries work:

1. Apply the enquiry database migration to the Supabase project.
2. Deploy `submit-enquiry` using the Supabase CLI.
3. Configure the function's server-side secrets in Supabase, not Cloudflare:
   `RESEND_API_KEY` (optional if email notifications are not needed),
   `RESEND_FROM_EMAIL`, `NOTIFY_EMAIL_TO`, `IP_HASH_SALT`, and `ALLOWED_ORIGINS`.
4. Set `ALLOWED_ORIGINS` to the exact deployed custom-domain origin:
   `https://rcpunecitylegends.in.net`. If you also use the Pages preview hostname, include it as a separate comma-separated origin only if the function's validation code supports that format.

See `SETUP_ENQUIRY_SYSTEM.md` for the complete Supabase/Resend instructions. Supabase service
role credentials are provided to Edge Functions by Supabase and must never be added to the
website or committed to Git.

## 5. Deploy and test

Save the settings and trigger deployment. Cloudflare should build the project and publish `out/`.
After deployment, test:

- Home page and public navigation
- Our Story, Team, Events and event details
- Partners, Collaborations, Journey and Manifesto
- Join Us and Contact
- `/sitemap.xml` and `/robots.txt`
- Enquiry form after the Supabase Edge Function is configured

## 6. Connect the purchased custom domain

The intended production hostname is `https://rcpunecitylegends.in.net`.

1. In Cloudflare, open **Workers & Pages → rcpunecitylegends → Custom domains**.
2. Choose **Set up a custom domain** and enter `rcpunecitylegends.in.net`.
3. Follow the exact DNS/nameserver instructions shown by Cloudflare for this domain. Do not reuse nameservers from another domain/zone.
4. If Cloudflare asks you to add the domain as a DNS zone and change nameservers at BigRock, first review/import existing DNS records. Do not change nameservers until you have checked whether the domain has any email or other DNS records that must be preserved.
5. Wait until Cloudflare reports the custom domain as active and its SSL certificate is ready.
6. In Cloudflare Pages → **Settings → Environment variables → Production**, set:
   `NEXT_PUBLIC_SITE_URL=https://rcpunecitylegends.in.net`
7. Trigger a fresh production deployment. `src/lib/site.ts` uses this variable to generate canonical metadata, `robots.txt`, the sitemap, and organization structured data.
8. Verify:
   - `https://rcpunecitylegends.in.net/`
   - `https://rcpunecitylegends.in.net/robots.txt`
   - `https://rcpunecitylegends.in.net/sitemap.xml`

Keep the `*.pages.dev` address as a deployment/preview hostname if desired. The custom domain and DNS registration are separate from Cloudflare Pages hosting. The domain registration is with BigRock; Cloudflare Pages continues to serve the site.

## Static hosting note

Do not run `npx opennextjs-cloudflare build` or `wrangler deploy` for this project. The project
uses `output: "export"` in `next.config.mjs`; `npm run build` creates `out/`, which Pages serves
as a static site.
