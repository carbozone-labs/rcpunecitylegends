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
4. Set `ALLOWED_ORIGINS` to the exact deployed Pages origin, e.g.
   `https://rcpunecitylegends.pages.dev`.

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

## 6. Domain later (optional)

You can publish immediately on the free `*.pages.dev` hostname. Buying a domain is optional.
If you purchase one later, add it under **Pages → Custom domains** and follow Cloudflare's DNS
instructions. Domain registration/renewal is separate from Cloudflare Pages hosting.

## Static hosting note

Do not run `npx opennextjs-cloudflare build` or `wrangler deploy` for this project. The project
uses `output: "export"` in `next.config.mjs`; `npm run build` creates `out/`, which Pages serves
as a static site.
