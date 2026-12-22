# Audit fixes tracker

**Sources:**

- `mobile-audit/REPORT.md` (IDs M-)
- `desktop-audit/REPORT.md` (IDs D-)

Mobile has no Critical findings and desktop has one Blocker (D-B1), so the top level is **Blocker**.

**Checked against the code** on 2026-12-16. Every finding below is still present. The lines the reports cite match: `PageHero.astro:44`, `HomeHero.astro:26`, `form-kit.tsx:147`, `client:visible` at `free-audit.astro:94` and `contact.astro:50`, `BaseLayout.astro:32`, HeroScreens `widths={[640, 960, 1280]}`, `site.ts` `bookingUrl: TBD`.

**Status values:**

- Open
- Fixed (confirmed in the rendered site)
- Partly fixed
- Needs input
- Deferred
- Won't fix

## Merged findings

| ID        | Sev                      | Finding                                                                                                 | Merged from                   | Batch | Status       | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------------------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------- | ----- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D-B1      | Blocker                  | No working way for a lead to reach the business: forms not connected; email, phone and booking link TBD | D-B1                          | A     | Partly fixed | **Done:** email and phone are live on every page; form functions built (`api/`, Resend, Turnstile, honeypot, server checks), tested end to end with delivery mocked at 390, 1440 and keyboard (`screenshots/batch-A/e2e-*.png`). **Left:** Corbin sets up Resend, Turnstile and the Vercel env vars (`docs/launch.md`); booking link still blank.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| D-H3      | High                     | Trust claims with nothing behind them, and TBD rows at trust points                                     | D-H3, M-M8 (photo frame part) | A     | Fixed        | Home strip says "Local, real person you can call" now that a phone exists (it falls back automatically if the phone is removed). About says "reply within one business day" (confirmed). Case-study brief, results and testimonial rows and the About photo frame render only when real content exists (Corbin chose "hide"). Rendered check: 0 TBD markers on home and case study.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| M-M7      | High (raised by desktop) | "Book a call" goes to `/contact`, where the booking link is TBD                                         | M-M7, D CTA table             | A     | Fixed        | `secondaryCta` in `site.ts` says "Ask a question" → `/contact` until `bookingUrl` is set, then "Book a call" → booking link. Pricing card buttons relabelled. Contact-page booking block hidden until the link exists. Rendered: 0 "Book a call" left in `dist/`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| D-H1      | High                     | Forms sit below decorative hero visuals on `/free-audit` and `/contact`                                 | D-H1, M-H1, M-H2, D-L4        | C     | Fixed        | Removed the review-sheet card and the hero jump button from /free-audit, and the map from /contact (the map stays on Home and About). On phones the audit form now comes before its facts, as on /contact. **Measured:** the first field's top edge is at 610 px (audit) and 711 px (contact) on a 390×844 screen, was 1,032 px and 1,325 px; 530 and 667 at 1440×900; 524 and 656 at 1280×720. Every page tested shows the first field on the first screen. Pages are 440–940 px shorter. I placed the form directly _after_ the hero, not _inside_ it, so the desktop and mobile layouts stay the same and the hero heading still introduces the page.                                                                                                                                                                                               |
| D-H2      | High                     | Canonical and og:url point to `.html` addresses                                                         | D-H2                          | E     | Fixed        | BaseLayout cleans the path before building the canonical and og:url. **Measured in `dist/`:** `/` → `https://falconridgemedia.ca/`, `/about`, `/services/web-design` and `/work/hansens-excavating`, all matching the sitemap. `vercel.json` sets `cleanUrls`, so `/about.html` redirects to `/about` on Vercel. 404 stays noindex.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| M-H3      | High                     | Pricing is 17 screens long on a phone                                                                   | M-H3, D pricing notes         | D     | Partly fixed | **All four fixes from the audit are in:**<br>• Below `sm`, each card shows 3 items and a native `<details>` link, "Show all N included" (44 px).<br>• From `sm` up, the list is simply open, using `::details-content`, but only where the browser supports it. Older browsers keep a working toggle.<br>• The hero plan stack is hidden on phones.<br>• The jump links are 44 px chips.<br>• Card spacing is tighter on phones.<br>**Measured in Chromium, WebKit and Firefox:** 17.1 → 14.9 screens at 390×844 on the final clean build. Desktop is unchanged (all 39 items visible, no toggles).<br>**Why only partly:** the audit estimated about 9 screens, but three sections of full cards can't get that short. Getting there needs a different phone layout, such as one compact comparison table, which is a design call. It's on your list. |
| M-M1      | Medium                   | Stacked hero buttons have ragged widths                                                                 | M-M1                          | B     | Fixed        | `flex-col sm:flex-row` with `w-full sm:w-auto` in PageHero and HomeHero. Measured: 358 px and 358 px at 390 (home, web design, pricing); 257 px and 152 px side by side at 1440 (unchanged).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| M-M2      | Medium                   | WebKit focuses the error summary off-screen                                                             | M-M2                          | B     | Fixed        | `scrollIntoView` then `focus({preventScroll})` in form-kit. Measured in WebKit: the summary sits at 96–270 px of 844, where it was −277 before. Same in Chromium. Real-iPhone check stays on the checklist.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| M-M3      | Medium                   | Hydration race shows the browser's own error bubble                                                     | M-M3, D                       | B     | Fixed        | `client:idle` on both forms. Re-ran the audit's test (submit 1 s after scrolling the form in, fresh load): 3 inline errors and no native bubble, in WebKit and Chromium.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| M-M6      | Medium                   | Landscape: the sticky header takes 17% of the screen                                                    | M-M6                          | B     | Fixed        | Header is `static` when the viewport is 30 rem tall or less. At 844×390 it scrolls away (top −400 after scrolling 400). Portrait and desktop are unchanged (sticky).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| M-M9      | Medium                   | Footer and inline links are under 44 px                                                                 | M-M9                          | B     | Fixed        | `inline-flex min-h-11` on footer links, breadcrumbs, the pricing jump links, "More about", "Read the Hansen's case study" (home and services) and the success-panel link. Measured at 390 on 5 pages: 0 targets under 44 px. The footer is about 60 px taller (expected).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| D-M1      | Medium                   | Pricing card buttons inconsistent, and "Ask about…" loses the plan                                      | D-M1                          | C     | Fixed        | Each pricing group has one primary button on its recommended card (Starter, Grow, One automation). The other cards use an outline "Ask about <plan>" button linking to `/contact?plan=<key>`. The contact form reads the key, ticks the matching service and starts the message ("I'd like to know more about the Care plan."), and the email carries a `plan` field. Measured at `/contact?plan=care-plan`: hosting-maintenance is ticked and the message is filled in.                                                                                                                                                                                                                                                                                                                                                                               |
| D-M2      | Medium                   | No call to action on proof pages until the closing panel                                                | D-M2                          | C     | Fixed        | New `InlineCta.astro` adds a text-link line, "Want this for your business? Start with a free website audit", after the case study's features (y 4300 of 6200) and under the About story (y 1690 of 5448). /work is not changed: its closing panel already sits right under its single card.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| D-M3      | Medium                   | `/free-audit` closing panel's primary button leads away from the audit                                  | D-M3                          | C     | Fixed        | The closing panel now shows "Request my free audit" (primary, links to #request) and "Ask a question first" (outline, links to /contact).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| M-M4      | Medium                   | Home is 11.8 screens on a phone                                                                         | M-M4                          | D     | Partly fixed | **Both trims from the audit are in:**<br>• Phones no longer show the map in the area section.<br>• Industries are a 2×2 grid of text with icons, with no photos (see D-M4).<br>The three local reasons stay, because "We know the market" isn't said anywhere else. Desktop is unchanged apart from D-M4.<br>**Measured** (390×844, Chromium; 320 is 11.9 screens, no overflow):<br>• home overall: 11.8 → 11.0 screens<br>• industries: 1.4 → 0.9<br>• area: 1.7 → 1.3<br>**Why only partly:** the length the audit wanted would also mean cutting the services overview (1.9 screens), which is a content decision. It's on your list.                                                                                                                                                                                                               |
| M-M5      | Medium                   | Case study repeats a screenshot and the "Results" heading                                               | M-M5, D note                  | D     | Fixed        | The second services screenshot is gone, and the six features are now one list. The doubled "Results" went in batch A: the band shows only confirmed rows, and the measured row is labelled "Measured results". The page is 470–960 px shorter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| M-M8      | Medium                   | About: falcon-tile hero and duplicate logo                                                              | M-M8, D note                  | D     | Fixed        | The falcon tile is hidden below `sm`: on a phone the hero is the heading and lead, and the story starts on the first screen. The logo card is gone from "Why Falcon Ridge". About is 1,250 px shorter at 390 and 350 px shorter at 1440.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D-M4      | Medium                   | Library stand-in photos on home; "used as stand-ins" credit in every footer                             | D-M4, M content notes         | D     | Fixed        | You chose to drop them. Removed the four Wikimedia photos (`src/assets/photos/`, `src/config/photos.ts`). Industries are now text with lucide icons. The footer credit line is gone, and "stand-in" and "Wikimedia" no longer appear in `dist/`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| D-M5      | Medium                   | One shared social preview image                                                                         | D-M5, M-L4                    | E     | Fixed        | I rewrote `scripts/og.mjs`. It now makes one 1200×630 card per page in Navy and Gold, with the page's own h1. The old card used the retired blue palette. Case-study cards say "Case study: a website by Falcon Ridge Media". BaseLayout picks `/og/<slug>.png` automatically and falls back to the default. There are 19 images; I looked at home, business automations, the case study and pricing. No new dependency.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| M-L1      | Low                      | Button label appears twice in the page text                                                             | M-L1, D                       | B     | Fixed        | The roll copy is now `::after` with `attr(data-label) / ""` (empty alt text), drawn only under `(hover: hover)`. Measured: textContent "Get a free website audit" once; the hover roll still runs at 1440; `::after` is `display: none` on touch.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| M-L2      | Low                      | WebKit loses focus when the menu closes                                                                 | M-L2                          | B     | Fixed        | A `close` listener focuses `.menu-btn` when focus is left in the closed menu or on body. Took two attempts: the first checked body only, but WebKit leaves focus on the menu's logo link. WebKit and Chromium now both put focus on the menu button after Escape.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| M-L3      | Low                      | Home LCP 2.1s on mobile (target under 2.0s)                                                             | M-L3                          | E     | Fixed        | Added 480 and 720 widths to the hero desktop capture (`HeroScreens.astro:28`). **Lighthouse mobile** (clean build, 3 runs, median; the audit's method): home LCP 2.1 s → 1.80 s, score 100.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| D-L1      | Low                      | Home title doesn't match the others                                                                     | D-L1                          | E     | Fixed        | The home title is now "Web design for Lethbridge businesses \| Falcon Ridge Media": 57 characters, sentence case, full brand name. The audit's suggestion was 61 characters, over CLAUDE.md's 60 limit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| —         | Launch                   | No security headers file and no `www` redirect                                                          | D section 8                   | E     | Fixed        | You picked Vercel, so this is `vercel.json`, not `_headers`. It covers cleanUrls, the www → apex redirect, CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options and caching for `/_astro/`. **Tested:** served all 19 routes with these headers in Chrome; no CSP violations and no console errors (only the deliberate 404 test). Both forms submitted through Turnstile (test key) to the real handlers with Resend mocked, and both emails were logged. One violation came up on the first run, Vite's inlined Plus Jakarta subset (`data:` font). I fixed it by allowing `font-src data:` and re-tested. The redirect and HSTS can only be checked on Vercel; they're on the checklist.                                                                                                                                        |
| —         | Launch                   | No analytics or conversion events                                                                       | D section 8                   | E     | Needs input  | CLAUDE.md says to ask before adding any script                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| D-L5      | Low                      | `npm audit`: 4 moderate in `css-what`                                                                   | D-L5                          | E     | Won't fix    | Build-time only, never shipped to visitors; `--force` would make breaking upgrades. Recheck after launch.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| M-L5      | Low                      | Hansen's stats in the hero screenshots could be read as ours                                            | M-L5                          | F     | Won't fix    | They're real and captioned as Hansen's site. Cropping weakens the proof.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D-L2      | Low                      | Copyright year set at build time                                                                        | D-L2                          | F     | Won't fix    | Rebuild in January; a client-side script isn't worth it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| D-L3      | Low                      | `/work` has a single project                                                                            | D-L3                          | F     | Won't fix    | Honest as written; fixed by shipping more work                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| M-content | Low                      | Service pages' "What's included" is long on phones                                                      | M section 4                   | F     | Deferred     | After launch; it sits inside a calm list and is not blocking                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## Batch log

### Batch A: blockers (commit `batch A`)

**Files:**

- `src/config/site.ts`: NAP, Picture Butte, `secondaryCta`
- `src/content/{home,about,faq,pricing,privacy,services,work}.ts`
- `src/components/about/{StorySection,AreaSection}.astro`
- `src/pages/{contact,free-audit}.astro`
- `src/pages/work/hansens-excavating.astro`
- `src/components/forms/{form-kit,AuditForm,ContactForm}.tsx`
- `src/env.d.ts`
- new: `api/_lib/forms.ts`, `api/audit.ts`, `api/contact.ts`, `docs/launch.md`
- `CLAUDE.md`: hosting and forms decided

**Also applied from the launch details form:**

- the Starter site price ($1,500)
- the out-of-area FAQ answer ("yes")
- the privacy policy now names Vercel and Resend, and says Turnstile is in use
- the service-area TBD marker removed

**Evidence:**

- build: 0 errors, 0 warnings; lint clean
- 13 server cases passed with mocked Resend and Turnstile:
  - valid, invalid and honeypot submissions
  - the no-JS 303 redirect
  - Turnstile pass and fail
  - the provider failing, which returns 502 so the form shows its fallback
  - email not configured
- end-to-end success panel at 390 touch, 1440 mouse and 1440 keyboard, through the real handlers on a local mock server

**Open question for Corbin:** the form's inbox answer was `hello@falconridgemedia.com`, but the business email is `.ca`. That's probably a typo. It only matters for the `FORM_TO_EMAIL` env var, which is set in Vercel, not in code.

### Batch B: shared building blocks (commit `batch B`)

**Files:**

- `src/components/sections/PageHero.astro`
- `src/components/home/HomeHero.astro`
- `src/components/ButtonLink.astro`
- `src/styles/content.css`
- `src/components/site/{Footer,Header,MobileMenu}.astro`
- `src/components/sections/Breadcrumbs.astro`
- `src/components/services/ProblemSection.astro`
- `src/components/home/FeaturedWork.astro`
- `src/components/pricing/PlanCard.astro`
- `src/pages/pricing.astro`
- `src/components/forms/{form-kit,AuditForm,ContactForm}.tsx`
- `src/pages/{free-audit,contact}.astro`

**Evidence:**

- build 0/0; lint clean
- `screenshots/batch-B/` at 320, 390, 768, 1024 and 1440, diffed against `screenshots/baseline/`
- **Height changes:**
  - footer +56–64 px (44 px links)
  - breadcrumbs +8 px
  - About, case study and contact shorter (batch A's hidden rows)
- **Looked at:**
  - 390 home and web-design heroes (full-width buttons)
  - 1440 footer (real phone and email, "Ask a question")
  - 1440 About (letter centred, no empty frame)
- No regressions found.

### Batch C: conversion (commit `batch C`)

**Files:**

- `src/pages/{free-audit,contact}.astro`
- `src/content/{free-audit,contact,home,pricing}.ts`
- `src/components/forms/ContactForm.tsx`
- `src/components/sections/InlineCta.astro` (new)
- `src/pages/work/hansens-excavating.astro`
- `src/components/about/StorySection.astro`
- `src/components/sections/AreaMapCard.astro`

**Copy changes:**

- The home hero's secondary button now reads "See the Hansen's site" and links to the case study.
- The contact lead now says "replies within one business day", taken from `site.responseTime`.

**Evidence:**

- build 0/0, lint clean, `verifyC.mjs`
- screenshots in `screenshots/batch-C/`, diffed against batch-B: only /free-audit, /contact, /about and the case study changed

**Regression found and fixed:** the "Picture Butte" map label added in batch A covered the "Lethbridge" label on Home and About.

- Picture Butte is 20 km north, so at this scale it sits under the pin.
- The map no longer draws a town in the patch just north of the pin.
- Picture Butte is still in the map's description and in the service-area text.
- Checked at 1440: same as baseline, with no overlap.

### Launch details from your form (applied with batch D)

Read from the form on 2026-12-16 at 12:30 p.m.

**Prices** (CAD, "starting at"):

| Plan            | Price               |
| --------------- | ------------------- |
| Starter         | $1,499 (was $1,500) |
| Business        | $2,999              |
| Care            | $79/month           |
| Grow            | $249/month          |
| One automation  | $499                |
| Office bundle   | $1,499              |
| Automation care | $129/month          |

**Payment terms:**

- written quote, always free
- 50% to start, the rest at launch
- monthly plans billed from launch, 3-month minimum
- 30 days' notice to cancel
- paid online through Stripe
- no GST added

**FAQ:**

- timelines: 2–3 weeks (Starter) and 4–6 weeks (Business)
- prices
- contract terms
- payment
- care plan: up to 2 hours of edits a month, then billed hourly
- handover: files, logins and domain access within 7 days

**Audit turnaround:** 3 business days (`site.auditTurnaround`).

**Privacy:**

- enquiries kept 12 months
- privacy contact `corbin@falconridgemedia.ca` (`site.privacyEmail`, privacy page only)
- the analytics section now says, accurately, that the site uses no analytics yet

**Automation pricing hint:** now shows the real prices.

**Gaps you left blank are hidden, not shown as [TBD]:**

- About: unfinished story paragraphs (years, background, why) and the name story are left out until you write them (`isFinished` in `src/content/about.ts`)
- case study: the results band appears only when a row has content

**Still shown as [TBD]:** only the "last reviewed" date on /privacy and /terms. It's a launch-day item.

### Batch D: page layout and content (commit `batch D`)

**Evidence:**

- build 0/0, lint clean
- `verifyD1.mjs` (pricing, in three browsers)
- `screenshots/batch-D/` at 5 widths, diffed against batch-C: every page is the same height or shorter, and none got taller

**Looked at:**

- 1440: home industries, About's name band, the case study's "What we built"
- 390: home area section, About's first screen
- 768: pricing cards (full lists)

**Regressions:** none found.

### Batch E: search, sharing and security (commit `batch E`)

**Files:**

- `src/layouts/BaseLayout.astro`
- `scripts/og.mjs`
- `public/og/*.png`
- `vercel.json` (new)
- `src/content/home.ts`
- `src/components/sections/HeroScreens.astro`
- `docs/launch.md`
- `astro.config.mjs` (comment)

**Evidence:**

- build 0/0, lint clean
- `verifyCSP.mjs`: headers present, 0 violations, both forms delivered to the mock

Analytics stays **Needs input**: the form names Cloudflare Web Analytics, but the permission box isn't ticked, and CLAUDE.md says to ask before adding a script. The privacy page now says accurately that there is no analytics yet.

### Batch F: polish

Nothing to change. Every batch F row is Won't fix or Deferred, with its reason in the table above. No commit.

### Final check (clean build: `rm -rf dist .astro && npm run build`)

**Build and lint:** build 0 errors, 0 warnings, no `[seo]` warnings; lint clean.

**axe, console, overflow and placeholders:** 19 routes × 390 / 1440 / 320 (`final.mjs`).

- 0 axe violations.
- 0 console errors and 0 failed requests.
- 0 overflow.
- One h1 on every page; every title ≤ 60 characters and every description ≤ 155.
- Placeholders: only "[TBD: date of reviewed version]" on /privacy and /terms.

**Links:**

- 19 internal paths return 200, and every #anchor exists.
- The 4 external links return 200.

**Lighthouse 13.8** (same method as the audits: 5 pages × 3 runs, median):

- 100 on all four categories, mobile and desktop.
- Mobile LCP 0.80–1.80 s; CLS ≤ 0.008.

**Primary action** (`e2e.mjs`, against a fresh test build, Resend mocked, Turnstile test key):

- 390 touch, 1440 mouse and 1440 keyboard-only all show "Thanks, your audit request is in".
- Keyboard-only: 10 Tabs from the top of the page to the first field.
- 3 mock emails to the inbox, each with reply-to set to the visitor.
- Screenshots: `screenshots/final/`.

**Production headers** (`verifyCSP.mjs`): every route served with `vercel.json`'s headers, 0 CSP violations, and both forms delivered.

**Diff review** (`ed8f185..HEAD`, 58 files): no secrets, debug code, `@ts-ignore`, `eslint-disable` or `!important` in the site.

### Review feedback from Corbin (2026-12-16)

| Item                                                     | Change                                                                                                                                                                                                                                                                                                                                                 | Checked                                                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Footer "Get in touch" icons out of line                  | Phone and email rows centre the icon on the 44 px link. The address row is padded to match.                                                                                                                                                                                                                                                            | 390 and 1440 screenshots                                                                                                                   |
| Mobile CTA panel missing the gold route and falcon       | Below 1024 px the panel has its own dotted route, rising to a small falcon in the bottom-right corner. Desktop is unchanged. The two routes now switch at exactly 64rem.                                                                                                                                                                               | 390 and 1440 screenshots                                                                                                                   |
| Mobile menu needs a Services dropdown and "All services" | Services is a native `<details>`: "All services" plus the 7 service pages. It opens by default on a services page and marks the current page.                                                                                                                                                                                                          | Chromium and WebKit: 8 links, all 44 px                                                                                                    |
| Some mobile heroes feel off                              | (1) Heroes below 1024 px get their own gold route. (2) The phone screenshot moves to the right corner below 1024 px, so it no longer covers the start of the Hansen's headline. (3) On phones, Free audit and Contact show their section heading only to screen readers, because the h1 above already says it, and the form starts closer to the hero. | 10 phone heroes reviewed                                                                                                                   |
| Desktop pricing cards need scrolling                     | From 768 px each card is a row: name, price and action on the left, the included list on the right.                                                                                                                                                                                                                                                    | Tallest card: 564 px at 1440×900, 584 at 1280×800, 602 at 1024×768 (was 1,060–1,145). Desktop pricing is now 9.9 screens at 1440, was 9.2. |

After: 0 axe violations, no overflow and no console errors on 19 routes at 390, 1440 and 320. Build 0/0, lint clean.
