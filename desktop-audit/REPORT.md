# Desktop and launch-readiness audit: Falcon Ridge Media

Audited 2026-12-16 against the local production build (`astro preview`, http://localhost:4329). I made no changes to the site's code.

This report builds on `mobile-audit/REPORT.md`. Where a mobile finding also affects desktop, I reference its ID (for example **mobile H1**) instead of repeating it.

## How it was tested

- **Routes:** 19 public routes, plus the 404 page (an unknown URL returns a real 404), the success state (`/contact?sent=1`) and the not-connected state after a submission.
- **Sizes:** 1024×768, 1280×720, 1440×900, 1920×1080 and 2560×1440.
- **Browsers:** Chrome on every route. WebKit (Safari's engine) and Firefox 162 on 8 key routes and every interactive test.
- **Screenshots:** in `desktop-audit/screenshots/`.
  - `1440-<route>-first.png` and `-full.png` for every route.
  - `1024-`, `1280-`, `1920-` and `2560-` for key pages.
  - `webkit-` and `firefox-` for the 8 key routes.
  - `chromium-services-menu.png`, `chromium-home-focus.png`, `chromium-contact-form.png` and `chromium-audit-not-connected.png` for interactive states.
  - I looked at every 1440 full-page screenshot.
- **Tools:**
  - axe-core on all 21 states.
  - Lighthouse desktop preset, 3 runs on 5 pages (medians reported).
  - Keyboard-only completion of the free audit in all three engines.
  - Link check of every internal link and anchor.
  - Rendered checks of meta tags, canonical URLs, schema and headings.
  - `npm audit`, a secrets search, and reading the form submission code.
- **Repeat check:** I reproduced every Blocker and High finding a second time, either with a second run or by checking the built HTML. Results and raw data are in `desktop-audit/data.json`.

---

## 1. Verdict: **Not ready**. It needs the blockers fixed first, and most of them are content you have to supply.

The design and engineering are launch quality. On desktop the layout is polished and specific to this business. Lighthouse scores 100 on every page tested, axe finds no violations, and every page works by keyboard in Chrome, WebKit and Firefox. **As it stands, the site cannot turn a visitor into a lead.** Both forms say "Online sending isn't connected yet". The fallback "reach us directly" shows `[TBD: email]` and `[TBD: phone]`, and "Book a call" links to a page whose booking link is also TBD. There is one code-level SEO bug to fix before launch: canonical URLs point to `.html` addresses that don't match the sitemap. Once the form endpoint, the contact details and that bug are fixed, the site is set up to convert. After that, what holds it back most is thin proof (one project, no results or testimonial yet) and forms placed below decorative hero visuals.

## 2. Purpose and audience

1. **Who comes, and why** (from CLAUDE.md and the site's copy):
   - Owners of small local businesses in Lethbridge and southern Alberta: trades, restaurants, shops, service companies.
   - They have no site, a social page only, or an old site that doesn't bring calls.
   - _Assumption:_ most arrive from Google Maps or search, a referral, or Corbin's own outreach (the audit form keeps `?ref=` parameters).
   - _Assumption:_ they're comparing us against a DIY builder (Wix, Squarespace, GoDaddy), a friend or relative who "does websites", a larger Lethbridge or Calgary agency, and doing nothing.
2. **Primary action:** request the free audit (`/free-audit`). **Secondary actions:** send a message (`/contact`), book a call (no destination yet), and call or email directly (TBD).
3. **Doubts the visitor needs answered before acting:**
   - Is this a real, local person?
   - Have they done this before, and is it any good?
   - What does it cost, and are there hidden monthly fees?
   - How long does it take, and how much work is it for me?
   - Do I own it if I leave?
   - Will it get me calls or found on Google?
   - What happens after I send the form, and will I be sold to?
4. **The job of each page:**

| Page                       | Job                                                                                            | Clear?                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `/`                        | Say what this is and who it's for, show the Hansen's proof, and route the visitor to the audit | Yes                                                     |
| `/services`                | Let a visitor find the right service                                                           | Yes                                                     |
| `/services/*` (7 pages)    | Answer "can you do this for me, how, and roughly what does it cost", then ask for the audit    | Yes                                                     |
| `/pricing`                 | Set price expectations and remove fear of hidden costs                                         | Yes in structure, but every price is TBD                |
| `/work`                    | Prove that we ship                                                                             | Thin: one project, and it overlaps the case study (Low) |
| `/work/hansens-excavating` | Turn the proof into trust: the problem, what we built, the outcome                             | Partly: results and testimonial are TBD                 |
| `/about`                   | Show there's a real, local person behind it                                                    | Partly: no photo, and the background is TBD             |
| `/free-audit`              | Collect the primary conversion                                                                 | Yes                                                     |
| `/contact`                 | Catch everyone not ready for an audit                                                          | Yes                                                     |
| `/faq`                     | Remove objections                                                                              | Yes                                                     |
| `/privacy`, `/terms`       | Meet legal needs and build trust                                                               | Yes                                                     |
| 404                        | Recover lost visitors                                                                          | Yes: it links home, to services and to the audit        |

## 3. Scorecard

| Area                         | Rating     | Why                                                                                                                                                                                                               |
| ---------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Message and first impression | Strong     | "Websites that get Lethbridge businesses called" is specific and local, with real Hansen's work beside it. Who, what and the next step are all on the first screen at every size.                                 |
| Conversion path              | Needs work | The forms aren't connected and the direct contact details are TBD, so every path dead-ends (B1). The forms also sit below decorative hero visuals (H1).                                                           |
| CTAs                         | Acceptable | One clear primary ("Get a free website audit"), consistently styled. "Book a call" doesn't book anything, and the pricing card buttons are inconsistent.                                                          |
| Trust and credibility        | Needs work | The Hansen's work is real and well shown. There are no results, testimonial, photo or phone yet, and "real person you can call" has no number to call.                                                            |
| Layout and visual polish     | Strong     | The container caps at 1440, so 1920 and 2560 stay composed. No overflow at any size. Navigation fits at 1024. Line lengths stay under 85 characters.                                                              |
| Navigation and structure     | Strong     | Current page is marked, "Free audit" sits in the header, the Services popover works by keyboard and closes with Escape, the header stays sticky, all anchors resolve and the 404 helps.                           |
| Forms                        | Acceptable | Short (3 fields; contact needs only a name and email), with good errors, keyboard flow and a not-connected state that never pretends it sent. There's no backend, no server-side validation and no Turnstile yet. |
| Accessibility                | Strong     | 0 axe violations on 21 states, a visible 2px focus ring, skip link first in the tab order, logical headings, and reduced motion respected.                                                                        |
| Performance                  | Strong     | Lighthouse desktop 100 on all 5 pages. LCP 0.2–0.5s, CLS 0–0.001, TBT 0ms, pages 111–334 KB.                                                                                                                      |
| Search and sharing           | Needs work | Titles, descriptions, H1s, schema, sitemap, robots and llms.txt are good. Canonical and og:url point to `.html` addresses (H2). Every page shares one OG image.                                                   |
| Launch readiness             | Needs work | No analytics, no security headers file, no form backend, and the 4 `npm audit` warnings are in build-time tools only. No secrets found.                                                                           |

## 4. Visitor walkthroughs

**1. Ready to act** (arrives on `/`, wants the audit):

- They click "Get a free website audit" in the hero or "Free audit" in the header: 1 click.
- At 1440 the hero is a heading and a preview card, and the form starts at 972px, just below the 900px fold. "Request my free audit" scrolls to it.
- They fill in 3 fields and submit: **2 clicks and 3 fields** in total.
- **Breaks down:** they see "Online sending isn't connected yet, so this wasn't sent… Please reach us directly: Email [TBD: email] Phone [TBD: phone]". The lead is lost (B1).

**2. Comparing options** (Home → Services → Web design → Pricing):

- Each service page answers what's included, the process, who it's for and FAQs. That part is good.
- They reach `/pricing` to compare, and **every price is `[TBD: price]`**, all 11 of them plus 7 payment terms.
- The card buttons mix "Get a free website audit", "Book a call" and "Ask about the Care plan", all generic. Both "Book a call" and "Ask about…" open the same contact form with nothing filled in (M1).
- **Breaks down:** without prices they have nothing to compare, and "Book a call" doesn't offer a time. A comparer is likely to leave and get a quote elsewhere.
- **Fix:** at least ranges, plus a working booking link.

**3. Sceptical, landing on an inner page** (e.g. `/work/hansens-excavating` from a link):

- Real screenshots, a clear challenge and a "What we built" list build credibility.
- Then "Results: `[TBD: results…]`" and "In their words: `[TBD: testimonial…]`".
- The first call to action inside the page is the CTA band about 4,800px down. Only the header "Free audit" button appears before it (M2).
- If they click "About", they meet a large empty photo placeholder and `[TBD: years of experience]`.
- **Breaks down:** the doubt "is this person experienced and real?" is never answered, and there's no phone number to test it.

## 5. CTA inventory

| Where                                           | Label                                                                                                                      | Goes to                                          | Weight                                                             | Recommendation                                                                                                            |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Header, every page                              | Free audit                                                                                                                 | `/free-audit`                                    | Primary (navy)                                                     | **Keep**                                                                                                                  |
| Hero, home, `/services`, service pages, pricing | Get a free website audit                                                                                                   | `/free-audit`                                    | Primary                                                            | **Keep**                                                                                                                  |
| Hero, home                                      | See our work                                                                                                               | `/work`                                          | Outline                                                            | **Change** to "See the Hansen's site" (there's one project; say which)                                                    |
| Hero, 8 pages, and CTA band (23 pages)          | Book a call                                                                                                                | `/contact`                                       | Outline                                                            | **Change:** point it to the booking link when it exists. Until then, use "Ask a question" (mobile M7).                    |
| Footer, every page                              | Book a call                                                                                                                | `/contact`                                       | Text link                                                          | **Change**, same as above                                                                                                 |
| CTA band, 14 pages                              | Get a free website audit                                                                                                   | `/free-audit`                                    | Gold on navy                                                       | **Keep**                                                                                                                  |
| CTA band, `/free-audit`                         | Contact us (primary) + Request my free audit (outline)                                                                     | `/contact`, `#request`                           | Primary goes away from the page's job                              | **Change:** make "Request my free audit" the primary and "Ask a question first" the outline (M3)                          |
| CTA band, `/faq`                                | Ask a question (primary) + Get a free website audit (outline)                                                              |                                                  |                                                                    | **Keep**: on the FAQ page, asking is the natural next step                                                                |
| CTA band, `/privacy`, `/terms`                  | Contact us + Get a free website audit (outline)                                                                            |                                                  |                                                                    | **Keep**                                                                                                                  |
| Pricing cards                                   | Get a free website audit / Book a call / Ask about the Care plan / Ask about the Office bundle / Ask about automation care | `/free-audit` or `/contact`                      | Mixed: "Book a call" is primary on one card and outline on another | **Change** to one pattern (M1)                                                                                            |
| Pricing cards                                   | More about website design / hosting and care / local SEO / business automations                                            | service pages                                    | Text link                                                          | **Keep**                                                                                                                  |
| Service pages, pricing section                  | See pricing                                                                                                                | `/pricing` (automations: `/pricing#automations`) | Outline                                                            | **Keep**                                                                                                                  |
| Home sections                                   | See all services, See all work, Read all FAQs, Read the Hansen's case study                                                |                                                  | Outline or text                                                    | **Keep**                                                                                                                  |
| `/free-audit` hero                              | Request my free audit                                                                                                      | `#request`                                       | Primary                                                            | **Keep**: it lands correctly at 1440 (field at 357px). At 1280×720 the submit button ends at 791px, below the fold (Low). |
| `/work`, `/about`                               | Hansen's Excavating                                                                                                        | case study                                       | Outline                                                            | **Keep**                                                                                                                  |
| Case study                                      | Visit the Hansen's Excavating website                                                                                      | external, new tab, labelled                      | Outline                                                            | **Keep**                                                                                                                  |
| 404                                             | Back to the home page (and service links)                                                                                  |                                                  | Primary                                                            | **Keep**                                                                                                                  |
| Form submit buttons                             | Request my free audit / Next / Send message                                                                                |                                                  | Primary                                                            | **Keep**: the labels say what happens                                                                                     |

There are no vague "Learn more" or "Submit" labels. All 60+ internal links and 29 anchors resolve (0 broken).

## 6. Findings, ordered by severity

### B1: No working way for a lead to reach the business

- **Severity:** Blocker
- **Where:** `/free-audit`, `/contact`, footer, all sizes and engines.
- **What's wrong:**
  - Both forms have no endpoint (`PUBLIC_FORM_ENDPOINT_AUDIT` and `PUBLIC_FORM_ENDPOINT_CONTACT` are unset), so submitting shows the not-connected note.
  - That note's fallback, the footer and `/contact` all show `[TBD: email]` and `[TBD: phone]`, and "Book a call" has no booking link.
  - **Every conversion path ends without a way to reach Corbin.**
- **Evidence:** `chromium-audit-not-connected.png`, reproduced by keyboard in Chrome, WebKit and Firefox. Code: `src/components/forms/form-kit.tsx:379-396`.
- **Good:** the code never pretends a message was sent, and failures keep what the visitor typed.
- **Once connected, there's still a risk of losing leads silently.** When the endpoint fails, the fallback shows the email and phone, so those must be filled in first. Ask the email provider for delivery alerts so a bounce doesn't go unnoticed.
- **Fix:**
  1. Fill in `email`, `phone` and `bookingUrl` in `src/config/site.ts` (needs input).
  2. Build the endpoint: a Cloudflare Pages Function in `/functions` that:
     - checks the required fields and their lengths again on the server
     - rejects the request if the honeypot field `company_website` is filled in
     - checks the Turnstile token (`form-kit.tsx:375` TODO)
     - emails the Workspace inbox through a transactional email API, with the visitor's address as reply-to
     - returns 200, or a 303 redirect to `?sent=1`, which the no-JS form also uses
  3. Set the two `PUBLIC_FORM_ENDPOINT_*` variables.
- **Effort:** M. **Mobile risk:** none.

### H1: Both forms sit below a decorative hero visual

- **Severity:** High (judgment call)
- **Where:** `/free-audit` and `/contact`, desktop. **Same root cause as mobile H1 and H2.**
- **What's wrong:**
  - At 1440×900 the first field is at 972px (`/free-audit`) and 984px (`/contact`), just below the fold.
  - The right half of the hero holds a tilted "Your website review" card, which repeats "What we look at" further down, or the service-area map, which also appears on `/about` and home.
  - At 1280×720 the contact Next button sits at 1,646px.
- **Why it matters:** a visitor who chose "Free audit" or "Contact" has already decided. The first screen should show the thing they came to use.
- **Fix (one change for both sizes):**
  - From `lg` up, put the form itself in the hero's right column, in place of the preview card and the map.
  - Below `lg`, put the form directly after the hero sentence.
  - The left column keeps the heading, the sentence, and "Free, no obligation, reply within one business day".
  - This resolves mobile H1 and H2 at the same time, with no conflict.
  - **How to test:** compare form starts (first field focused) per visit before and after, once analytics exists.
- **Files:** `src/pages/free-audit.astro`, `src/pages/contact.astro`, `src/components/sections/PageHero.astro`.
- **Effort:** M. **Mobile risk:** low; it's the same change the mobile audit asks for.

### H2: Canonical and og:url point to `.html` addresses that the sitemap and links don't use

- **Severity:** High
- **Where:** every page, in the `<head>`.
- **What's wrong:**
  - The home canonical is `https://falconridgemedia.ca/index.html`, and `/about` is `…/about.html`.
  - The sitemap, breadcrumb schema and every internal link use `/` and `/about`.
  - Most static hosts, Cloudflare Pages included, redirect `/about.html` to `/about`, so the canonical would point at a redirect.
- **Evidence:** `dist/index.html` and `dist/about.html` canonical tags, and `dist/sitemap-0.xml`.
- **Root cause:** `build.format: "file"` makes `Astro.url.pathname` end in `.html`.
- **Why it matters:** Google gets two addresses for every page and may index the wrong one or split ranking signals. Local search is the main thing this business sells, so its own SEO has to be clean.
- **Fix:** in `src/layouts/BaseLayout.astro:32`, normalise the path before building `canonical` and `ogUrl`: strip a trailing `index.html` or `.html`, so `/index.html` becomes `/` and `/about.html` becomes `/about`. The 404 page stays noindex.
- **Effort:** S. **Mobile risk:** none.

### H3: Visible trust claims aren't backed yet

- **Severity:** High
- **Where:** home trust strip, `/about`, `/pricing` "Included in every website".
- **What's wrong:**
  - Home says "Local, real person you can call", and about says "Emails and calls get a reply quickly", but no phone or email exists anywhere.
  - `/about` shows a 440px grey photo placeholder in the "Who you'll be working with" section.
  - The case study shows TBD results and testimonial rows.
  - Placeholders are clearly marked (red dashed `[TBD]`), so nothing pretends to be real. To a visitor, it reads as unfinished at the exact points where trust is decided.
- **Fix:** mostly content (section 8). If launching before the content exists:
  - Hide rows whose value is TBD instead of showing the marker (the Results and In their words rows, the photo frame).
  - Change "Local, real person you can call" to "A local person, not a call centre" until there's a number.
- **Files:** `src/components/home/HomeHero.astro` (trust strip), `src/pages/about.astro`, `src/pages/work/hansens-excavating.astro`.
- **Effort:** S. **Mobile risk:** none.

### M1: Pricing card buttons follow no pattern, and "ask about" loses the plan

- **Severity:** Medium
- **Where:** `/pricing`.
- **What's wrong:**
  - Nine cards use five different button labels. "Book a call" is primary on "One automation" but outline on "Business site".
  - "Ask about the Care plan", "Ask about the Office bundle" and "Ask about automation care" all open `/contact` with nothing selected, so the visitor has to say again which plan they meant.
- **Fix:**
  - Use one pattern: the recommended card's button is primary, "Get a free website audit", and every other card uses an outline "Ask about <plan>" button.
  - Link these to `/contact?plan=<slug>`. ContactForm reads the parameter and pre-ticks the matching service chip and pre-fills the message ("I'm interested in the Care plan.").
- **Files:** `src/content/pricing.ts`, `src/components/pricing/PlanGroup.astro`, `src/components/forms/ContactForm.tsx`.
- **Effort:** S–M. **Mobile risk:** none. It fits mobile H3, which collapses the bullet lists, not the buttons.

### M2: Proof pages have no call to action until the closing band

- **Severity:** Medium
- **Where:** `/work/hansens-excavating`, `/work`, `/about`.
- **What's wrong:** the first in-page call to action sits about 4,500–4,800px down (about 5 screens) at every desktop size. The case study is where a sceptical visitor makes up their mind.
- **Fix:** after the "What we built" list, add one line with a text link: "Want this for your business? Start with a free website audit". The header button stays.
- **Effort:** S. **Mobile risk:** none. It adds about 50px.

### M3: The closing panel on `/free-audit` pushes visitors away from the audit

- **Severity:** Medium
- **What's wrong:** on the audit page, the gold primary in the closing panel is "Contact us", and the audit is the outline button.
- **Fix:** swap them. "Request my free audit" becomes the primary (it links to the form), and "Ask a question first" becomes the outline. The title "Rather talk to someone first?" can stay.
- **File:** `src/content/free-audit.ts` (CTA band object).
- **Effort:** S. **Mobile risk:** none.

### M4: Library stand-in photos on home, credited in every footer

- **Severity:** Medium
- **Where:** home "Trades, kitchens, shops and services" section; credits in the footer of every page.
- **What's wrong:**
  - Four Wikimedia photos: a German carpenter, a US Army cooking competition, a florist and a pressure washer.
  - The footer of every page reads "Photographs, used as stand-ins: …".
  - It's the one part of the site that looks templated, and the footer line tells visitors it's unfinished.
- **Fix:**
  - Replace them with local photos, which would be ideal.
  - Or drop the photos, keep the four industries as text with icons, and remove the credit line.
  - Related: mobile M4.
- **Files:** `src/components/home/Industries.astro`, `src/components/site/Footer.astro:75`.
- **Effort:** S. **Mobile risk:** none; it shortens the mobile page.

### M5: Every page shares one social preview image

- **Severity:** Medium for launch, since Corbin's outreach will share links.
- **What's wrong:** `og:image` is `/og/default.png` on all routes, so a shared case study looks the same as a shared privacy page (mobile L4).
- **Fix:** `scripts/og.mjs` exists, so generate one image each for home, services, the 7 service pages, pricing, free audit and the case study.
- **Effort:** M. **Mobile risk:** none.

### Mobile findings that also apply on desktop

- **Mobile M7 ("Book a call" doesn't book):** upgrade it to **High**. It's the secondary action on 23 pages.
- **Mobile M3 (form hydration race):** applies on desktop too. Use `client:idle`.
- **Mobile M5 (case study repeats a screenshot and "Results"):** visible at 1440.
- **Mobile M8 (about: logo tile hero and duplicate logo):** at 1440 the logo appears three times above the fold area.
- **Mobile L1 (duplicate button label in page text):** the roll plays on desktop hover. The accessible name is fine.

### L1: Home title doesn't match the others

- **Severity:** Low
- **What's wrong:** "Lethbridge Web Design for Local Business | Falcon Ridge" uses Title Case and a shortened brand name. Every other title is sentence case with "Falcon Ridge Media".
- **Suggestion:** "Lethbridge web design for local businesses | Falcon Ridge Media", 61 characters, or drop "for local businesses" if you want it shorter.
- **File:** `src/content/home.ts`.

### L2: Copyright year is set at build time

- **Severity:** Low
- **What's wrong:** `Footer.astro:22` uses `new Date().getFullYear()` when the site is built, so the footer keeps saying © 2026 after New Year until the next deploy.
- **Fix:** rebuild in January, or accept it.

### L3: `/work` lists a single project

- **Severity:** Low
- **What's wrong:** the work page has one project, and its copy is honest ("We're a young studio"). On desktop it shows the Hansen's phone mockup and then the same site at full width.
- **Fix:** fine for launch. Add projects as they ship, and label any concept work "Concept".

### L4: 1280×720: submit button below the fold after the hero jump

- **Severity:** Low
- **What's wrong:** after clicking "Request my free audit" on `/free-audit`, the submit button ends at 791px on a 720px-tall screen.
- **Fix:** resolved by H1.

### L5: `npm audit` warnings

- **Severity:** Low
- **What's wrong:** 4 moderate advisories in `css-what`, which is pulled in by build tooling and isn't shipped to visitors.
- **Fix:** update when upstream releases a fix. Don't run `npm audit fix --force`, because it makes breaking changes.

**Checked and fine:**

- overflow at 1024–2560
- the header at 1024 (no wrapping)
- measure and line length (no paragraph over 85 characters per line)
- 2560 composition (container capped at 1440, gutters grow)
- heading order (no skipped levels)
- alt text
- focus ring in all three engines (2px navy outline)
- skip link (first tab stop)
- Services popover (opens, closes on Escape, works by keyboard)
- sticky header
- hover states (primary goes from navy to a lighter navy, and the label rolls)
- reduced motion
- console (no errors on any route)
- unique titles and descriptions within length limits
- one H1 per page
- JSON-LD types match the visible content (FAQPage only where FAQs show, Service on service pages)
- `robots.txt`, the sitemap and `/llms.txt`
- 404 is noindex and returns status 404
- no `noindex` leaks
- no secrets in `src/`
- external links open in a new tab and say so

## 7. Copy recommendations

| Where                       | Current                                                                | Suggested                                                                                                                                            |
| --------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home H1                     | Websites that get Lethbridge businesses called                         | **Keep.** It's specific, local and about outcomes; a competitor couldn't use it unchanged.                                                           |
| Home sentence               | A Lethbridge studio for fast, phone-first sites people find on Google. | Keep                                                                                                                                                 |
| Home trust strip            | Local, real person you can call                                        | Once the phone exists, show the number: "Call Corbin: (needs input)". Until then: "A local person, not a call centre".                               |
| Home hero secondary         | See our work                                                           | See the Hansen's site                                                                                                                                |
| Secondary everywhere        | Book a call                                                            | Use the booking link when it exists (needs input); until then "Ask a question"                                                                       |
| `/services` H1              | Services for local businesses in Lethbridge                            | It could be anyone's. Suggest "A site first, then getting found", which the home page already uses, with "in Lethbridge" in the sentence underneath. |
| `/free-audit` sentence      | We'll look at your website and Google listing like a customer would.   | Keep, and add the turnaround once known: "…and send you a short written review within (needs input)."                                                |
| `/free-audit` closing panel | Contact us / Request my free audit                                     | Request my free audit (primary) / Ask a question first                                                                                               |
| `/contact` sentence         | Tell us what you need. Corbin, who will build your site, replies.      | Tell us what you need. Corbin, who will build your site, replies within one business day. (Confirmed fact, now said where it matters.)               |
| Pricing card buttons        | Five different labels                                                  | Recommended card: "Get a free website audit"; every other card: "Ask about <plan>"                                                                   |
| Case study, results         | [TBD]                                                                  | Needs input: only real, measurable results (calls, form enquiries, search position) with dates. Hide the row until then.                             |
| Case study, testimonial     | [TBD]                                                                  | Needs input: only if Hansen's provides one, with their permission to name them                                                                       |
| About                       | [TBD] years, background, why, name story, photo                        | Needs input. Two sentences of real background do more for a sceptical visitor than any design change.                                                |

## 8. Needed before launch

**Needed from you:**

1. **Contact details:**
   - business email (Workspace)
   - phone number
   - booking link (Google Calendar appointment schedule)
   - Google Business Profile URL (for `sameAs`, which is currently empty)
2. **Hosting and form decisions:**
   - the hosting choice (Cloudflare is proposed)
   - the transactional email provider
   - a Turnstile site key and secret (secret as an environment variable only)
3. **Prices:**
   - 11 plan prices and automation pricing, or at least ranges
   - 7 payment terms: quote, deposit, balance, billing date, cancellation, payment methods, GST
4. **Audit turnaround time.**
5. **About:**
   - a photo of you
   - years of experience
   - your background
   - why you started
   - the meaning of the name
   - confirmation of the service-area list
6. **Case study:** the original brief, real results (if any) and a testimonial (only if Hansen's gives one).
7. **Privacy:**
   - the analytics choice (Cloudflare Web Analytics or Plausible)
   - the email provider and where it stores data
   - how long you keep enquiries
   - a privacy contact email
   - the review date
8. **Photos:** local photos for the industries section, or approval to drop the photos.
9. **Approvals:**
   - your go-ahead to add analytics (CLAUDE.md requires asking)
   - your go-ahead to deploy and connect the domain

**What I can do** (once you approve):

- H2 canonical fix
- the endpoint function with server-side checks, the honeypot and Turnstile wiring
- a `public/_headers` file with:
  - `Strict-Transport-Security`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - a `Permissions-Policy`
  - a `Content-Security-Policy` that allows only self, Turnstile and the analytics script
  - `frame-ancestors 'none'`
- a redirect from `www` to the apex domain (`_redirects`, or a host rule)
- conversion tracking once analytics is chosen:
  - a "form sent" event on both success states
  - click events on "Free audit" and "Book a call"
- the per-page OG images
- hiding TBD rows if launching before the content exists
- every layout fix listed in section 9

**Privacy and email consent questions to confirm** (Alberta, Canada; this isn't legal advice):

- **Alberta PIPA:** if the email or form provider stores data outside Canada, which is likely, the privacy policy must say so and give a contact who can answer questions. The policy has slots for this; fill them in.
- **CASL:** replying to someone who wrote to you is fine. Adding them to a newsletter is not, without express consent. The form already says "No mailing list", so keep it that way, or add a separate, unticked opt-in later.
- **Turnstile:** it's a Cloudflare service that runs in the visitor's browser. Name it in the "Spam protection" section, which already links Cloudflare's privacy policy.

**Production checklist:**

- environment variables set on the host
- HTTPS enforced
- `www` redirect
- the 404 served with status 404 (works locally)
- remove `?sent=1` test links from any notes
- rollback: Cloudflare Pages keeps every deploy, so a rollback is one click; also keep the project in git, which it isn't yet
- error monitoring: email alerts from the form function on failure are enough at this size

## 9. Best path forward (desktop and mobile combined)

**Before launch** (highest impact for least effort first):

1. **Contact details in `site.ts`** (needs input). This fixes the footer, contact page, form fallbacks and schema in one place (B1).
2. **Canonical fix** (H2, S).
3. **Form endpoint, Turnstile and server-side checks** (B1, M).
4. **Booking link, or "Book a call" renamed** (mobile M7, S).
5. **Hide unfilled trust rows and change the "you can call" wording** if the content isn't ready (H3, S).
6. **Prices, at least ranges** (needs input). Without them, `/pricing` can't do its job.
7. **Quick fixes from the mobile batch:**
   - full-width hero buttons on phones (mobile M1)
   - `client:idle` on the forms (mobile M3)
   - scroll the error summary into view (mobile M2)
   - focus back on the menu button (mobile L2)
   - the landscape header (mobile M6)
   - 44px footer links (mobile M9)
8. **Swap the closing-panel buttons on `/free-audit` (M3)** and make the pricing card buttons consistent (M1).
9. **Security headers, `www` redirect, analytics with conversion events** (after your go-ahead).
10. **Send a real test submission from each form on the live domain** (section 11).

**First two weeks after launch:**

1. Form in the hero on `/free-audit` and `/contact` (H1, which also covers mobile H1 and H2). With analytics live, you can compare form starts before and after.
2. Shorten pricing on phones (mobile H3).
3. A call to action inside the case study, work and about pages (M2).
4. Industries section: local photos or no photos, and remove the footer credit line (M4).
5. Per-page OG images (M5).
6. Case study repeats and about-page logo duplicates (mobile M5, M8).

**Later:**

- Trim the home page on phones (mobile M4).
- Collapse "What's included" on service pages.
- Make the button label roll CSS-only (mobile L1).
- Add a second case study as soon as one ships.
- Add results to Hansen's once measurable.

## 10. What's working (don't change)

- **Headline and positioning:** specific, local, about outcomes, with real work beside it on the first screen.
- **Visual system:**
  - navy and gold used with restraint, with one primary style everywhere
  - consistent cards, radii, icons and spacing
  - real screenshots, clearly captioned
  - a composed layout at 2560
- **Honesty:**
  - TBD markers are impossible to mistake for real content
  - the Google Business Profile mock is labelled "Example"
  - "We're a young studio"
  - "We only publish results we can back up"
  - the not-connected form state never fakes success
- **Short forms:** 3 fields for the audit; only a name and email are required to contact.
- **Performance:** Lighthouse 100 on desktop and 99–100 on mobile, CLS 0 and no blocking scripts.
- **Accessibility:** clean in all three engines, fully keyboard operable, with a visible focus ring and a working skip link.
- **SEO groundwork:** schema that matches each page, `llms.txt`, a robots file that welcomes AI crawlers, unique titles and descriptions, and FAQ content written to be quoted.
- **Service pages:** each answers what's included, the process, who it's for, pricing and FAQs, then makes one ask.
- **404 page:** a real 404 status, a helpful message and useful links.

## 11. Not verified

**Couldn't test here:**

- the production host: HTTPS, headers, `www` and `.html` redirect behaviour, and the 404 status on Cloudflare
- real email delivery and spam-folder placement
- Turnstile, which doesn't exist yet
- analytics events, which don't exist yet
- how share previews render on Facebook, LinkedIn and Messages
- real Safari on macOS (WebKit through Playwright is close but not identical)
- screen readers (VoiceOver, NVDA)
- Windows high-contrast mode and display scaling at 125% or 150%
- real Google indexing

**Checklist for the live site:**

1. Load `http://falconridgemedia.ca`, `http://www.falconridgemedia.ca` and `https://www.falconridgemedia.ca`. All should end at `https://falconridgemedia.ca/` in one redirect.
2. Open `/about.html`. It should redirect to `/about`. View the source: the canonical should be `https://falconridgemedia.ca/about`.
3. Check the security headers at securityheaders.com. Aim for an A.
4. **Send a real audit request** with your own details and a recognisable business name. Confirm:
   - the success message appears
   - the email arrives in the Workspace inbox within a minute
   - it isn't in spam
   - replying goes to the address you entered
5. **Send a real contact message** the same way, choosing two service chips. Confirm both chips and the message arrive.
6. Temporarily break the endpoint (a wrong variable on a preview deploy) and submit. You should see the failure note with your real email and phone, and what you typed should still be in the form.
7. Submit the form ten times quickly. Turnstile or rate limiting should stop it, and the button shouldn't send twice.
8. Paste the home page and case-study URLs into Facebook's Sharing Debugger and a LinkedIn post preview. Check the image and title.
9. Submit the sitemap in Google Search Console and inspect `/`. Google's chosen canonical should be `https://falconridgemedia.ca/`.
10. In the analytics dashboard, check that your test submissions appear as conversions.
11. Visit `/does-not-exist`. It should show the 404 page, with status 404 in the browser's network tab.
