# Security and performance hardening (2026-12-17)

All measured locally on the production build (`astro build` + `astro preview`). Nothing was deployed; no real email
was sent; nothing was sent to the live site except plain page and header requests.

| Finding                                                      | Risk            | Fix                                                                                                                             | Proof                                                                                                  |
| ------------------------------------------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Previews without a Turnstile secret accepted any submission  | Medium          | Fails closed everywhere on Vercel; only local runs skip it                                                                      | test "without a Turnstile secret on Vercel…"                                                           |
| Over-long fields silently cut; no body limit; no `maxlength` | Low             | 400 on any over-limit field, 413 over 16 KB, matching `maxlength` on every input                                                | tests "oversized fields…", "over 16 KB…"                                                               |
| Unknown fields and multipart accepted                        | Low             | Per-form field allowlist; JSON or urlencoded only                                                                               | test "unknown fields, wrong types…" (400/415)                                                          |
| No rate limiting                                             | Medium          | Vercel Firewall rule on `/api/*`, 5/min per IP (dashboard, steps in docs/launch.md), about US$0.50 per million allowed requests | Corbin to add; rapid repeats with one token are refused (test)                                         |
| Line breaks in a name reached the email subject              | Low             | Control characters removed from one-line fields; reply-to only a validated address; plain text only                             | test "HTML in fields stays plain text…"                                                                |
| Cross-site POSTs reached the handler                         | Low             | Origin must be this site                                                                                                        | test "a cross-site Origin is refused"                                                                  |
| Browser showed success on any 2xx                            | Low             | Success only on `{"ok": true}`; failure note shows phone and email; one email retry with an idempotency key                     | tests "an email failure is never shown as success…"; keyboard form test                                |
| Scripts needed `'unsafe-inline'`                             | Medium          | Every script is a file; CSP `script-src 'self' https://challenges.cloudflare.com`                                               | 0 inline scripts in 19 pages; 38 page loads with the CSP applied, 0 violations, real Turnstile loads   |
| HTML comments in output                                      | Low             | Stripped after build                                                                                                            | 0 comments in built pages                                                                              |
| Secrets                                                      | None found      | n/a                                                                                                                             | working tree, 24 commits of history and `dist` scanned (Resend, Turnstile, private keys, AWS, generic) |
| Dependencies: 4 moderate (css-what via svgo in Astro)        | Build time only | Not forced (the only fix is a major downgrade)                                                                                  | `npm audit --omit=dev` traces them to the build-time image optimiser                                   |
| Forms shipped ~92 KB compressed JS (React)                   | Performance     | Plain HTML + one 2.8 KB script, same behaviour                                                                                  | Contact 92.8 → 2.8 KB, Free audit 91.4 → 2.8 KB (gzip)                                                 |
| 298 KB full-size image fallback                              | Performance     | `Photo` component (AVIF + WebP, fallback capped at the largest width) on every image; build fails over 200 KB                   | largest delivered image 127 KB; budget check proven to fail and to honour the allow-list               |
| No favicon.ico; logo and OG images uncached                  | Low             | 16/32/48 px .ico; 1 day for logo and icons, 1 week for OG images                                                                | vercel.json                                                                                            |

CSS: inline kept. Lighthouse mobile, median of 3: FCP 0.90 s inline vs 1.05 to 1.21 s external; second page with a
warm cache 400 ms inline vs 444 ms external.

Lighthouse mobile, median of 3 runs (Lighthouse 13.8.0, local production build, 2026-12-17):

| Page           | Perf | LCP    | CLS | TBT  |
| -------------- | ---- | ------ | --- | ---- |
| Home           | 100  | 1.50 s | 0   | 0 ms |
| Pricing        | 100  | 0.90 s | 0   | 0 ms |
| Website design | 100  | 0.90 s | 0   | 0 ms |
| Contact        | 100  | 0.90 s | 0   | 0 ms |
| Free audit     | 100  | 0.90 s | 0   | 0 ms |

Re-measured on the final build (with the Photo component): identical medians. Page weight: home 162 KB, pricing 114 KB, website design 156 KB, contact 446 KB and free audit 445 KB (was about 534 KB; most of what's left is Cloudflare's Turnstile script).
