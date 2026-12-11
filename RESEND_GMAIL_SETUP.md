# Resend email notifications to Gmail

The public website's enquiry forms already submit to the Supabase Edge Function
`submit-enquiry`. That function stores each enquiry in Supabase and sends an
email through Resend when the Resend secrets are configured.

## Notification destination

The configured destination is:

`rcpunecitylegends@gmail.com`

## One-time setup

1. Create/sign in to a Resend account: https://resend.com
2. Add `rcpunecitylegends.in.net` under **Domains** in Resend.
3. Copy the DNS records shown by Resend into GoDaddy DNS and wait until the domain is verified.
4. In Resend, create an API key with **Sending access**. Keep it private.
5. From the project root, open PowerShell and link the Supabase project if not already linked:

   ```powershell
   npx supabase@latest login
   npx supabase@latest link --project-ref YOUR_SUPABASE_PROJECT_REF
   ```

6. Add the Resend settings as Supabase Edge Function secrets (replace the example API key with your real key):

   ```powershell
   npx supabase@latest secrets set RESEND_API_KEY='re_xxxxxxxxxxxxxxxxx'
   npx supabase@latest secrets set RESEND_FROM_EMAIL='RC Pune City Legends <noreply@rcpunecitylegends.in.net>'
   npx supabase@latest secrets set NOTIFY_EMAIL_TO='rcpunecitylegends@gmail.com'
   npx supabase@latest secrets set ALLOWED_ORIGINS='https://rcpunecitylegends.in.net,https://www.rcpunecitylegends.in.net'
   npx supabase@latest secrets set IP_HASH_SALT='replace-with-a-long-random-value'
   ```

7. Deploy the function:

   ```powershell
   npx supabase@latest functions deploy submit-enquiry
   ```

8. Submit a test enquiry from the live website. Check the Gmail Inbox and Spam folder.
   In Supabase, open **Table Editor → enquiries** and check `notification_status`:
   - `sent`: Resend accepted the email.
   - `failed`: check `notification_error`, the Resend API key, sender and domain verification.
   - `skipped`: one or more Resend secrets are missing.

## Important security notes

- Do **not** put `RESEND_API_KEY` in `.env.local`, `.env.production`, browser code, GitHub, or the website hosting panel.
- Do **not** send the Supabase service-role/secret key to the browser.
- Resend sends from an address on a domain verified in Resend. The Gmail address above is the **recipient**, not the sender.
- The website can still store enquiries in Supabase even if email notification is not configured. Email notifications begin only after the secrets are set and the Edge Function is deployed.
- Full step-by-step setup and troubleshooting: `docs/deployment/SETUP_ENQUIRY_SYSTEM.md`.
