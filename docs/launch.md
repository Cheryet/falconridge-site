# Launch guide

How the contact and audit forms are connected, and what to set up before the site goes live.
Hosting is **Vercel Pro**, form email goes through **Resend**, and spam protection is **Cloudflare Turnstile** (Corbin, 2026-12-16).
Nothing here is live until Corbin gives the go-ahead to deploy and connect the domain.

## Holding page (before launch)

While the full site is being finished, the domain can show a one-page "under construction" notice with the email
address. It lives in `holding/` (the page itself is `holding/components/HoldingPage.astro`) and uses the site's own
tokens, fonts and logo. Every other address (`/pricing`, typos) shows the same page with a 404 status. It is
`noindex`, ships no JavaScript and has no sitemap, so search results never keep a "coming soon" copy.

- **Turn it on:** Vercel → Project → Settings → Environment Variables → add `SITE_MODE` = `holding` (Production;
  Preview too if you want previews to show it), then redeploy. The build command stays `npm run build`.
- **Try it locally:** `npm run build:holding && npm run preview`.
- **Launch the full site:** delete `SITE_MODE` in Vercel and redeploy. Nothing else changes: same project, same
  domain, same DNS.

## How a form submission travels

1. The visitor submits the form on `/free-audit` or `/contact`.
2. The React island sends it as JSON to `/api/audit` or `/api/contact`. Those are Vercel Functions in `api/`, and the shared logic is in `api/_lib/forms.ts`.
3. The function:
   - drops honeypot hits (bots fill the hidden field)
   - re-checks every field
   - verifies the Turnstile token
   - emails the enquiry through Resend, with **reply-to set to the visitor**, so pressing Reply in your inbox answers them
4. The visitor sees the success panel. If anything fails, they see "this wasn't sent" with your email and phone, and what they typed stays in the form, so no enquiry is lost silently.
5. Without JavaScript, the browser posts the form directly and gets redirected to `?sent=1`.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name                           | Value                                                                                 | Secret?                     |
| ------------------------------ | ------------------------------------------------------------------------------------- | --------------------------- |
| `PUBLIC_FORM_ENDPOINT_AUDIT`   | `/api/audit`                                                                          | No (it ends up in the page) |
| `PUBLIC_FORM_ENDPOINT_CONTACT` | `/api/contact`                                                                        | No                          |
| `PUBLIC_TURNSTILE_SITE_KEY`    | `0x4AAAAAAG0W0Vvi5i3UuRb1` (widget created 2026-12-17)                                | No (public by design)       |
| `TURNSTILE_SECRET_KEY`         | Turnstile secret key                                                                  | **Yes**                     |
| `RESEND_API_KEY`               | Resend API key, with "Sending access" only                                            | **Yes**                     |
| `FORM_TO_EMAIL`                | the inbox that receives enquiries: `hello@falconridgemedia.ca` (confirmed 2026-12-16) | No                          |
| `FORM_FROM_EMAIL`              | `Falcon Ridge website <website@forms.falconridgemedia.ca>`                            | No                          |
| `TURNSTILE_HOSTNAMES`          | Optional. Leave unset: the default is `falconridgemedia.ca,www.falconridgemedia.ca`   | No                          |

`PUBLIC_` values are baked in at build time, so **redeploy after changing them**. Never put any of these in the repo or in `.env` files that get committed. `.env` is already ignored.

**Spam check rules** (`api/_lib/forms.ts`): a submission is accepted only if Cloudflare says the token is valid, the token was made by the same form (`audit` or `contact`), and it came from an allowed hostname: the apex, `www`, or this project's own Vercel addresses (plus `localhost` when not on Vercel). On Vercel, production **and previews**, a missing `TURNSTILE_SECRET_KEY` rejects every submission and logs why, so set the secret for both Production and Preview. Only local runs without the secret fall back to the honeypot.

**Other server checks** (2026-12-17, covered by `npm test`): only POSTs from this site's own origin; only JSON or urlencoded bodies up to 16 KB; only the fields each form has, each within its length limit (anything else is a 400, never silently cut); control characters removed from one-line fields so nothing can reach an email header; plain-text emails only, with reply-to set only to a validated address; one retry of a failed email with an idempotency key; generic error messages and no visitor data in logs.

For local testing, `.env.local` (git-ignored) holds the same values. Add `TURNSTILE_SECRET_KEY=...` to it yourself from the Cloudflare dashboard.

Until the `PUBLIC_FORM_ENDPOINT_*` values are set, the forms show "Online sending isn't connected yet" and give your email and phone instead.

## One-time setup

1. **Resend**
   1. Create an account and add the domain `falconridgemedia.ca`.
   2. Use the sending subdomain `forms.falconridgemedia.ca` (Resend's advice: it keeps sending separate from the root domain, where Gmail lives). DNS is in Cloudflare, so Resend's **Auto configure** adds the records (MX and SPF on `send.forms`, DKIM on `resend._domainkey.forms`). They don't touch the root MX records, so Gmail is unaffected. Add a `_dmarc` TXT record (`v=DMARC1; p=none;`) if there isn't one. Leave the return path at its default, and keep open and click tracking off (the privacy policy says no tracking). Then `FORM_FROM_EMAIL` is `Falcon Ridge website <website@forms.falconridgemedia.ca>`.
   3. Wait for "Verified", then create an API key with sending access.
2. **Turnstile**
   1. In a free Cloudflare account, go to Turnstile → Add widget.
   2. Add the hostnames `falconridgemedia.ca`, `www.falconridgemedia.ca`, `localhost` (for local testing) and your Vercel address once it exists. Done 2026-12-17: the widget exists and accepts `localhost`.
   3. Choose Managed mode. Copy the site key and the secret key.
   4. For testing, Cloudflare publishes always-pass test keys: site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`.
3. **Vercel**
   1. Import the GitHub repo. The framework preset is Astro, the build command is `npm run build` and the output folder is `dist`.
   2. Add the variables above and deploy to a preview URL first.
4. **Rate limit** (Vercel → Project → Firewall → Configure → New rule). One rule, about US$0.50 per million allowed requests:
   - If: Request Path starts with `/api/`
   - Then: Rate Limit, fixed window, 60 seconds, 5 requests, keyed on IP, action Deny (429)
   - Publish it, then send 6 quick test requests from your own browser's console to a preview, not production, if you want to see the 429.
5. **Test on the preview URL** before connecting the domain. Use the checklist in `audit-fixes/SUMMARY.md`.

## What `vercel.json` does

- `cleanUrls` serves `/about` from `about.html` and redirects `/about.html` to `/about`, so the address matches the canonical tag.
- A `www.falconridgemedia.ca` request is redirected (308) to `https://falconridgemedia.ca`, with the same path.
- **Security headers on every page:**
  - Content-Security-Policy, which allows only the site itself plus Cloudflare Turnstile's script and frame. Scripts have no `'unsafe-inline'`: every script is a file (Vite's `assetsInlineLimit: 0` in `astro.config.mjs`, and `public/js/motion-first.js`). Styles keep `'unsafe-inline'` because the CSS is inlined for speed and Astro and Turnstile set `style` attributes; injected CSS can't run code.
  - HSTS (2 years, this domain only)
  - nosniff
  - Referrer-Policy
  - Permissions-Policy
  - no framing
- Long-lived caching for `/_astro/` files, whose names change with every build. The logo and icons cache for a day, social images for a week (their names don't change, so not longer), and `/api/` responses are never cached.
- **If you add a third-party script** (analytics, booking widget), add its origin to the CSP's `script-src`, and to `connect-src` or `frame-src` if it needs them. Without that, the browser blocks it.

## Social preview images

Each page has its own 1200×630 card in `public/og/`, showing the page's headline in Navy and Gold. Regenerate them when a page's h1 changes or a page is added:

```
npm run build && node scripts/og.mjs && npm run build
```

A page without its own card falls back to `public/og/default.png`.

## Before the domain is connected (needs Corbin's go-ahead)

- Move the Vercel project from the Hobby team to Pro. Hobby is for testing only: its terms don't allow commercial use.

- Point `falconridgemedia.ca` at Vercel in Cloudflare DNS, with the records set to "DNS only" (grey cloud), not proxied, and make the apex domain primary, with `www` redirecting to it.
- Check that `http://`, `www.` and `/about.html` all end at `https://falconridgemedia.ca/about` in one redirect.
