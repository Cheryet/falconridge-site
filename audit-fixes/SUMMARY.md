# Audit fixes: summary

**Branch:** `audit-fixes` (7 commits on top of the baseline `ed8f185`). Not merged, not deployed.
**Detail:** every finding, its evidence and the batch logs are in `audit-fixes/TRACKER.md`.

## Verdict: Ready once your items are done

The site is ready on everything I can control:

| Check                                              | Result          |
| -------------------------------------------------- | --------------- |
| Lighthouse (mobile and desktop, every page tested) | 100             |
| axe violations                                     | 0               |
| Overflow, console errors, broken links             | 0               |
| Visible placeholders                               | 2, down from 85 |

On a phone and on a desktop, the forms start on the first screen. Real contact details are on every page, and the security headers are tested.

One thing stops launch, and only you can do it: **the forms can't deliver email until Resend, Turnstile and the Vercel environment variables are set up** (`docs/launch.md`). The code is finished and tested end to end with delivery mocked. A real test submission on the Vercel preview is the last step.

## Before and after

|                                             | Before (audits)                                                       | After (clean build)                                                                                                                                     |
| ------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop audit verdict                       | Not ready                                                             | Ready once your items are done                                                                                                                          |
| Can a lead reach you?                       | No: forms said "not connected", and email, phone and booking were TBD | Email and phone on every page. Forms send through `/api/*` with Resend, Turnstile and a honeypot, tested at 390, 1440 and by keyboard (delivery mocked) |
| Visible `[TBD]` markers                     | 85, on 18 pages                                                       | 2: the "last reviewed" date on /privacy and /terms                                                                                                      |
| First form field (390 px phone)             | /free-audit 1,032 px down; /contact behind a map, about 2 screens     | 610 px and 711 px: on the first screen                                                                                                                  |
| First form field (1440 × 900)               | below the hero visuals                                                | 530 px and 667 px: on the first screen                                                                                                                  |
| Pricing length on a phone                   | 17.1 screens                                                          | 14.9 screens                                                                                                                                            |
| Home length on a phone                      | 11.8 screens                                                          | 11.0 screens                                                                                                                                            |
| Canonical / og:url                          | `…/about.html`, `…/index.html`                                        | `…/about`, `…/`, matching the sitemap on all 18 pages                                                                                                   |
| Social preview                              | 1 image, old blue palette                                             | 19, one per page, Navy and Gold                                                                                                                         |
| Lighthouse mobile (5 pages, 3 runs, median) | 99–100; home LCP 2.1 s                                                | 100 / 100 / 100 / 100; home LCP 1.80 s                                                                                                                  |
| Lighthouse desktop                          | 100                                                                   | 100 / 100 / 100 / 100                                                                                                                                   |
| axe (19 routes, 390 and 1440)               | 0                                                                     | 0                                                                                                                                                       |
| Security headers / www redirect             | none                                                                  | `vercel.json`: CSP, HSTS, nosniff, Referrer, Permissions, no framing, www → apex, clean URLs                                                            |
| Tap targets under 44 px (390)               | footer, breadcrumbs, inline links                                     | none on the 5 pages measured                                                                                                                            |

## Counts by status (30 tracked findings)

| Status       | Count |
| ------------ | ----- |
| Fixed        | 21    |
| Partly fixed | 3     |
| Needs input  | 1     |
| Won't fix    | 4     |
| Deferred     | 1     |

The 21 Fixed findings are confirmed in the rendered site.

### Every finding that isn't Fixed, with its reason

| ID                                                 | Status       | Why                                                                                                                                                                                                                     |
| -------------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-B1 No way for a lead to reach you                | Partly fixed | Contact details are live and the form functions are built and tested. Real delivery needs your Resend, Turnstile and Vercel setup.                                                                                      |
| M-H3 Pricing is long on a phone                    | Partly fixed | Every fix the audit listed is in, and the page went from 17.1 to 14.9 screens. The audit's estimate of about 9 screens needs a different phone layout (for example one comparison table). That's a design call for you. |
| M-M4 Home is long on a phone                       | Partly fixed | Both trims are in (no map on phones, industries as a 2×2 text grid), and the page went from 11.8 to 11.0 screens. Going further means cutting the services overview (1.9 screens), which is a content call.             |
| Analytics                                          | Needs input  | Your form names Cloudflare Web Analytics, but the permission box wasn't ticked, and CLAUDE.md says to ask before adding a script. The privacy page now says, accurately, that the site has no analytics.                |
| D-L5 `npm audit`: 4 moderate in `css-what`         | Won't fix    | Build-time only and never sent to visitors. The forced upgrade would break the build. Recheck after launch.                                                                                                             |
| M-L5 Hansen's stats in the hero screenshots        | Won't fix    | They're real and captioned as Hansen's site. Cropping them out weakens the proof.                                                                                                                                       |
| D-L2 Copyright year set at build time              | Won't fix    | Rebuild in January; a script isn't worth it.                                                                                                                                                                            |
| D-L3 `/work` has one project                       | Won't fix    | It's honest as written. More real work fixes it.                                                                                                                                                                        |
| Service pages' "What's included" is long on phones | Deferred     | Not blocking; after launch.                                                                                                                                                                                             |

## What I applied from your form, and need you to confirm

Read from the form on 2026-12-16 at 12:30 p.m. These are your answers, put into site copy. Please check the wording:

- **Prices** (CAD, "starting at"):

  | Plan            | Price                                     |
  | --------------- | ----------------------------------------- |
  | Starter         | $1,499 (your form changed it from $1,500) |
  | Business        | $2,999                                    |
  | Care            | $79/month                                 |
  | Grow            | $249/month                                |
  | One automation  | $499                                      |
  | Office bundle   | $1,499                                    |
  | Automation care | $129/month                                |

- **"GST: none"** became "No GST is added to the listed prices."
- **"Stripe"** became "Online through Stripe." I didn't name card types or say "invoice link".
- **Care edits** became "up to 2 hours of edits a month; time beyond that is billed hourly". The hourly rate isn't stated anywhere.
- **Privacy contact** is `corbin@falconridgemedia.ca`, on the privacy page only. Everything else uses `hello@falconridgemedia.ca`.
- **Picture Butte** is added to the service area. On the map it would sit under the Lethbridge pin, so the map leaves out its dot. It's still in the map's description and in every town list.

## What you still need to provide or decide

**To launch:**

1. **Form inbox:** confirmed as `hello@falconridgemedia.ca` (the `.com` was a typo). Set `FORM_TO_EMAIL` to it on Vercel.
2. **Resend.** Add and verify the domain (DNS is in Cloudflare: use Resend's Auto configure on `forms.falconridgemedia.ca`), then create an API key. Steps are in `docs/launch.md`.
3. **Turnstile.** You asked to be walked through it: the step-by-step is in `docs/launch.md`, under "One-time setup → Turnstile". It takes about five minutes in a free Cloudflare account.
4. **Vercel.** Import the repo, set the 7 environment variables, deploy a preview, and run the checklist below. Make sure `TURNSTILE_SECRET_KEY` is set: in production the forms now reject every submission without it (they used to skip the check), and the function log says why.
5. **"Last reviewed" date** on /privacy and /terms. You said they take effect on the launch date. On launch day, set it in `src/components/legal/LegalPage.astro:23` (`<DraftNotice lastUpdated="…" />`). A legal read of both drafts is still worth doing: both files are marked as drafts pending review.

**To strengthen the site (it looks complete without these):**

6. **Google Business Profile URL.** For `sameAs` in the schema, and so the address details can be checked against it.
7. **About:** years of experience, background, why you started, the story behind the name, and a photo ("later"). Each paragraph appears as soon as it's filled in `src/content/about.ts`.
8. **Hansen's case study:** a measured result and a quote. Both need Hansen's permission.
9. **Analytics.** Tick permission and I'll add Cloudflare Web Analytics, the CSP entry and the privacy text.
10. **Design calls.** Do you want a compact pricing table on phones (M-H3) and a shorter services overview on the home page (M-M4)?

## Secrets

No secret values were exposed in this work. Nothing needs rotating. The only keys in the repo are Cloudflare's public always-pass **test** keys, in `docs/launch.md`. Real keys go only in Vercel's environment variables.

## Checklist

### On the Vercel preview URL (before the domain is connected)

- [ ] Submit the **free audit form** once with real details. The email arrives in the inbox, and Reply goes to the address you typed.
- [ ] Submit the **contact form** from `/contact?plan=care-plan`. "Hosting and care" is pre-ticked, the message is pre-filled, and the email shows the plan.
- [ ] Submit with the email field blank. Inline errors appear, the summary is focused, and nothing is sent.
- [ ] In DevTools, check the response headers: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options and X-Frame-Options are all present.
- [ ] `/about.html` redirects to `/about`.
- [ ] Paste a page URL into a social post preview (LinkedIn Post Inspector or similar). It shows that page's own Navy and Gold card.

### On a real phone (iPhone Safari, and Android Chrome if you can)

- [ ] On /free-audit and /contact, the first field is visible without scrolling.
- [ ] Submit the audit form. The keyboard doesn't cover the button, and the success message shows.
- [ ] Submit with an empty field. The error summary scrolls into view.
- [ ] Open and close the menu, including with a Bluetooth keyboard's Escape. Focus goes back to the menu button.
- [ ] In landscape, the header scrolls away.
- [ ] Pricing: "Show all N included" opens each card. The jump chips land on their sections.
- [ ] Tap the phone number and the email in the footer. They open the dialler and the mail app.

### In a desktop browser (Chrome, Safari, Firefox)

- [ ] Hovering a primary button rolls the label once, and copying it pastes the label once.
- [ ] Tab through /free-audit from the top and send the form with the keyboard only.
- [ ] Pricing shows every item in every card, with no toggles.

### On the live site (after you give the go-ahead to connect the domain)

- [ ] `http://`, `www.` and `/about.html` all end at `https://falconridgemedia.ca/about` in one redirect.
- [ ] Send one real test submission from each form on the live domain, then delete the test emails.
- [ ] Submit `sitemap-index.xml` in Google Search Console.
- [ ] The Google Business Profile's name, phone and website match the site footer exactly.


## Live test (2026-12-17)

Deployed to https://falconridge-site.vercel.app (Vercel Hobby, for testing). Both forms delivered real emails to the Gmail inbox through Resend, with the Turnstile check passing. The first deploy's form functions crashed because the ES module imports had no `.js` extension; fixed in `a1b11b3`. Live checks: 19 routes at 320, 390 and 1440 px, 0 axe violations, all links fine, all security headers set.
