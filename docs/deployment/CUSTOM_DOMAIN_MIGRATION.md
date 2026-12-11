# Custom domain migration: rcpunecitylegends.in.net

## Repository changes
- `src/lib/site.ts` now defaults the canonical site URL to `https://rcpunecitylegends.in.net`.
- `.env.example` documents `NEXT_PUBLIC_SITE_URL`.
- The existing `siteUrl()` helper continues to drive Next.js metadata, canonical URLs, Open Graph base URLs, `robots.txt`, `sitemap.xml`, and Organization JSON-LD.
- Existing Cloudflare Pages static-export hosting, Supabase integration, design, and application functionality are unchanged.

## Cloudflare Pages
1. Add `rcpunecitylegends.in.net` under the existing Pages project **Custom domains**.
2. Follow only the DNS/nameserver values Cloudflare displays for this exact domain.
3. Review existing BigRock DNS records before changing nameservers, especially if Titan Email or other email service is activated.
4. Set the Cloudflare Pages Production environment variable:
   `NEXT_PUBLIC_SITE_URL=https://rcpunecitylegends.in.net`
5. Redeploy after setting the variable.

## Supabase enquiry function
If the enquiry function validates browser origins, update its server-side `ALLOWED_ORIGINS` secret to include:
`https://rcpunecitylegends.in.net`
Do not place service-role keys or other server secrets in the Next.js public environment.

## Verification after DNS activation
- Open the custom-domain homepage over HTTPS.
- Check `/robots.txt` and confirm it references the custom-domain sitemap.
- Check `/sitemap.xml` and confirm all generated `<loc>` URLs use the custom domain.
- Test navigation, team/event pages, enquiry form, and email links.
- In Search Console, add/verify the new domain property and submit the new sitemap URL.

The `pages.dev` hostname can remain available as a preview/fallback address. This repository update does not itself change BigRock nameservers, Cloudflare dashboard settings, Supabase secrets, or Google Search Console.
