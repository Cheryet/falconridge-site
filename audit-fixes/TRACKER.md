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
| D-B1 | Blocker | No working way for a lead to reach the business: forms not connected; email, phone and booking link TBD | D-B1 | A | Needs input | The endpoint needs a host, an email provider and Turnstile keys. The contact details are yours to give. I can write the function code once the provider is picked. |
| D-H3 | High | Trust claims with nothing behind them, and TBD rows at trust points ("real person you can call", "Emails and calls get a reply quickly", empty photo frame, Results and testimonial rows) | D-H3, M-M8 (photo frame part) | A | Open | Reword the claims, and lay the sections out so they look complete without the missing items |
| M-M7 | High (raised by desktop) | "Book a call" (23 pages, header area, footer) goes to `/contact`, where the booking link is TBD | M-M7, D CTA table | A | Open | Label becomes "Ask a question" until `bookingUrl` exists, then switches to the booking link automatically |
| D-H1 | High | Forms sit below decorative hero visuals on `/free-audit` and `/contact` | D-H1, M-H1, M-H2, D-L4 | C | Open | **One fix for both sizes:** the form goes in the hero's right column from `lg`, and right after the hero sentence below `lg`. Removes the preview card and the contact map from these heroes. |
| D-H2 | High | Canonical and og:url point to `.html` addresses | D-H2 | E (done first in the run) | Open | One change in BaseLayout |
| M-H3 | High | Pricing is 17 screens long on a phone | M-H3, D pricing notes | D | Open | Desktop is unaffected; the collapse applies below `sm` only |
| M-M1 | Medium | Stacked hero buttons have ragged widths | M-M1 | B | Open | Shared PageHero and HomeHero |
| M-M2 | Medium | WebKit focuses the error summary off-screen | M-M2 | B | Open | form-kit, shared by both forms |
| M-M3 | Medium | Hydration race shows the browser's own error bubble | M-M3, D (applies to desktop) | B | Open | `client:idle` |
| M-M6 | Medium | Landscape: the sticky header takes 17% of the screen | M-M6 | B | Open | Height media query only |
| M-M9 | Medium | Footer and inline links are under 44px | M-M9 | B | Open | `.foot-link` plus the inline link pattern; the success link becomes an outline button |
| D-M1 | Medium | Pricing card buttons inconsistent, and "Ask about…" loses the plan | D-M1 | C | Open | `/contact?plan=` pre-ticks the service chip |
| D-M2 | Medium | No call to action on proof pages until the closing panel | D-M2 | C | Open | One text-link line on case study, work and about |
| D-M3 | Medium | `/free-audit` closing panel's primary button leads away from the audit | D-M3 | C | Open | Swap the buttons |
| M-M4 | Medium | Home is 11.8 screens on a phone | M-M4 | D | Open | Phone-only trims |
| M-M5 | Medium | Case study repeats a screenshot and the "Results" heading | M-M5, D note | D | Open | |
| M-M8 | Medium | About: falcon-tile hero and duplicate logo | M-M8, D note | D | Open | The photo-frame part is handled in D-H3 |
| D-M4 | Medium | Library stand-in photos on home; "used as stand-ins" credit in every footer | D-M4, M content notes | D | Needs input | Your call: drop the photos (recommended) or supply local ones |
| D-M5 | Medium | One shared social preview image | D-M5, M-L4 | E | Open | Uses the existing `scripts/og.mjs`; no new dependency |
| M-L1 | Low | Button label appears twice in the page text | M-L1, D note | B | Open | CSS-only roll, only on devices with hover |
| M-L2 | Low | WebKit loses focus when the menu closes | M-L2 | B | Open | |
| M-L3 | Low | Home LCP 2.1s on mobile (target under 2.0s) | M-L3 | E | Open | Add 480/720 image widths |
| D-L1 | Low | Home title doesn't match the others | D-L1 | E | Open | |
| — | Launch | No security headers file and no `www` redirect | D section 8 | E | Open | `public/_headers` and `_redirects` are host files; they work on Cloudflare Pages and have no effect elsewhere |
| — | Launch | No analytics or conversion events | D section 8 | E | Needs input | CLAUDE.md says to ask before adding any script |
| D-L5 | Low | `npm audit`: 4 moderate in `css-what` | D-L5 | E | Won't fix | Build-time only, never shipped to visitors; `--force` would make breaking upgrades. Recheck after launch. |
| M-L5 | Low | Hansen's stats in the hero screenshots could be read as ours | M-L5 | F | Won't fix | They're real and captioned as Hansen's site. Cropping weakens the proof. |
| D-L2 | Low | Copyright year set at build time | D-L2 | F | Won't fix | Rebuild in January; a client-side script isn't worth it |
| D-L3 | Low | `/work` has a single project | D-L3 | F | Won't fix | Honest as written; fixed by shipping more work |
| M-content | Low | Service pages' "What's included" is long on phones | M section 4 | F | Deferred | After launch; it sits inside a calm list and is not blocking |
