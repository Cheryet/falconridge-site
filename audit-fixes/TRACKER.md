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

| ID | Sev | Finding | Merged from | Batch | Status | Notes |
|---|---|---|---|---|---|---|
| D-B1 | Blocker | No working way for a lead to reach the business: forms not connected; email, phone and booking link TBD | D-B1 | A | Partly fixed | **Done:** email and phone are live on every page; form functions built (`api/`, Resend, Turnstile, honeypot, server checks), tested end to end with delivery mocked at 390, 1440 and keyboard (`screenshots/batch-A/e2e-*.png`). **Left:** Corbin sets up Resend, Turnstile and the Vercel env vars (`docs/launch.md`); booking link still blank. |
| D-H3 | High | Trust claims with nothing behind them, and TBD rows at trust points | D-H3, M-M8 (photo frame part) | A | Fixed | Home strip says "Local, real person you can call" now that a phone exists (it falls back automatically if the phone is removed). About says "reply within one business day" (confirmed). Case-study brief, results and testimonial rows and the About photo frame render only when real content exists (Corbin chose "hide"). Rendered check: 0 TBD markers on home and case study. |
| M-M7 | High (raised by desktop) | "Book a call" goes to `/contact`, where the booking link is TBD | M-M7, D CTA table | A | Fixed | `secondaryCta` in `site.ts` says "Ask a question" → `/contact` until `bookingUrl` is set, then "Book a call" → booking link. Pricing card buttons relabelled. Contact-page booking block hidden until the link exists. Rendered: 0 "Book a call" left in `dist/`. |
| D-H1 | High | Forms sit below decorative hero visuals on `/free-audit` and `/contact` | D-H1, M-H1, M-H2, D-L4 | C | Open | **One fix for both sizes:** the form goes in the hero's right column from `lg`, and right after the hero sentence below `lg`. Removes the preview card and the contact map from these heroes. |
| D-H2 | High | Canonical and og:url point to `.html` addresses | D-H2 | E (done first in the run) | Open | One change in BaseLayout |
| M-H3 | High | Pricing is 17 screens long on a phone | M-H3, D pricing notes | D | Open | Desktop is unaffected; the collapse applies below `sm` only |
| M-M1 | Medium | Stacked hero buttons have ragged widths | M-M1 | B | Fixed | `flex-col sm:flex-row` with `w-full sm:w-auto` in PageHero and HomeHero. Measured: 358 px and 358 px at 390 (home, web design, pricing); 257 px and 152 px side by side at 1440 (unchanged). |
| M-M2 | Medium | WebKit focuses the error summary off-screen | M-M2 | B | Fixed | `scrollIntoView` then `focus({preventScroll})` in form-kit. Measured in WebKit: the summary sits at 96–270 px of 844, where it was −277 before. Same in Chromium. Real-iPhone check stays on the checklist. |
| M-M3 | Medium | Hydration race shows the browser's own error bubble | M-M3, D | B | Fixed | `client:idle` on both forms. Re-ran the audit's test (submit 1 s after scrolling the form in, fresh load): 3 inline errors and no native bubble, in WebKit and Chromium. |
| M-M6 | Medium | Landscape: the sticky header takes 17% of the screen | M-M6 | B | Fixed | Header is `static` when the viewport is 30 rem tall or less. At 844×390 it scrolls away (top −400 after scrolling 400). Portrait and desktop are unchanged (sticky). |
| M-M9 | Medium | Footer and inline links are under 44 px | M-M9 | B | Fixed | `inline-flex min-h-11` on footer links, breadcrumbs, the pricing jump links, "More about", "Read the Hansen's case study" (home and services) and the success-panel link. Measured at 390 on 5 pages: 0 targets under 44 px. The footer is about 60 px taller (expected). |
| D-M1 | Medium | Pricing card buttons inconsistent, and "Ask about…" loses the plan | D-M1 | C | Open | `/contact?plan=` pre-ticks the service chip |
| D-M2 | Medium | No call to action on proof pages until the closing panel | D-M2 | C | Open | One text-link line on case study, work and about |
| D-M3 | Medium | `/free-audit` closing panel's primary button leads away from the audit | D-M3 | C | Open | Swap the buttons |
| M-M4 | Medium | Home is 11.8 screens on a phone | M-M4 | D | Open | Phone-only trims |
| M-M5 | Medium | Case study repeats a screenshot and the "Results" heading | M-M5, D note | D | Open | |
| M-M8 | Medium | About: falcon-tile hero and duplicate logo | M-M8, D note | D | Open | The photo-frame part is handled in D-H3 |
| D-M4 | Medium | Library stand-in photos on home; "used as stand-ins" credit in every footer | D-M4, M content notes | D | Needs input | Your call: drop the photos (recommended) or supply local ones |
| D-M5 | Medium | One shared social preview image | D-M5, M-L4 | E | Open | Uses the existing `scripts/og.mjs`; no new dependency |
| M-L1 | Low | Button label appears twice in the page text | M-L1, D | B | Fixed | The roll copy is now `::after` with `attr(data-label) / ""` (empty alt text), drawn only under `(hover: hover)`. Measured: textContent "Get a free website audit" once; the hover roll still runs at 1440; `::after` is `display: none` on touch. |
| M-L2 | Low | WebKit loses focus when the menu closes | M-L2 | B | Fixed | A `close` listener focuses `.menu-btn` when focus is left in the closed menu or on body. Took two attempts: the first checked body only, but WebKit leaves focus on the menu's logo link. WebKit and Chromium now both put focus on the menu button after Escape. |
| M-L3 | Low | Home LCP 2.1s on mobile (target under 2.0s) | M-L3 | E | Open | Add 480/720 image widths |
| D-L1 | Low | Home title doesn't match the others | D-L1 | E | Open | |
| — | Launch | No security headers file and no `www` redirect | D section 8 | E | Open | `public/_headers` and `_redirects` are host files; they work on Cloudflare Pages and have no effect elsewhere |
| — | Launch | No analytics or conversion events | D section 8 | E | Needs input | CLAUDE.md says to ask before adding any script |
| D-L5 | Low | `npm audit`: 4 moderate in `css-what` | D-L5 | E | Won't fix | Build-time only, never shipped to visitors; `--force` would make breaking upgrades. Recheck after launch. |
| M-L5 | Low | Hansen's stats in the hero screenshots could be read as ours | M-L5 | F | Won't fix | They're real and captioned as Hansen's site. Cropping weakens the proof. |
| D-L2 | Low | Copyright year set at build time | D-L2 | F | Won't fix | Rebuild in January; a client-side script isn't worth it |
| D-L3 | Low | `/work` has a single project | D-L3 | F | Won't fix | Honest as written; fixed by shipping more work |
| M-content | Low | Service pages' "What's included" is long on phones | M section 4 | F | Deferred | After launch; it sits inside a calm list and is not blocking |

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
