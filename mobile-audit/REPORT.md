# Mobile audit: Falcon Ridge Media

Audited 2026-12-16 against the local production build (`astro preview`, http://localhost:4329). I made no changes to the site's code.

**Who it's for:** owners of small local businesses in Lethbridge and southern Alberta (trades, restaurants, shops, service companies). They are busy, mostly non-technical, often on a phone, and sceptical of agencies.
**What they come to do:** decide whether a local person can build or fix their website and get them found, what it costs, and whether to trust him.
**Primary action:** request the free website audit (`/free-audit`). Secondary actions are the contact form and "Book a call".

## How it was tested

- **Stack:** Astro 7 static output with React islands (the two forms, hydrated `client:visible`), Tailwind 4 with tokens, a native `<dialog>` for the mobile menu and a `popover` for the Services menu. Breakpoints are Tailwind's defaults (sm 40rem, lg 64rem), plus container queries in the automation diagram.
- **Routes:** 19 public routes, plus the 404 page (an unknown URL returns a real 404), the contact success state (`/contact?sent=1`) and the form error, sending, failed and not-connected states.
- **Widths:** 320×640, 360×780, 390×844 (iPhone 13 profile, touch, DPR 3), 430×932 and landscape 844×390.
- **Browsers:** Chromium (Chrome 1x7), and WebKit through Playwright for 7 key routes and every interactive test.
- **Tools:**
  - **axe-core** on all 21 states.
  - **Lighthouse mobile**, three runs per page on 5 key pages; medians are reported.
  - **Rendered DOM measurements:**
    - hit areas of every interactive element
    - font sizes
    - paragraph line counts
    - overflow and the element causing it
    - page and section heights in screen heights
    - input attributes
  - **Text at 200%**, done by setting the root font size, on 5 routes.
  - **Reduced motion**, emulated.
- **Screenshots:** in `mobile-audit/screenshots/`.
  - `390-<route>-first.png` and `390-<route>-full.png` for every route.
  - `320-*`, `844-*` and `webkit-*` for the other widths and WebKit.
  - Interactive states: `*-menu-open`, `*-contact-step2`, `*-contact-errors*`, `*-audit-errors*`, `*-faq-open` and `zoom200-home`.
- **Repeat check:** every High and Medium finding was reproduced a second time. One early lead turned out to be a timing effect; it's rewritten as M7. The image-sharpness concern was dropped because the 1280w source is served correctly at DPR 3.

---

## 1. Verdict

On a phone the site already feels calm, well made and fast. Nothing overflows at any width, axe finds no violations on any route, Lighthouse scores 99–100, and the menu, accordions and forms behave properly. What hurts it most is **where the action sits**. On both pages meant to convert (`/free-audit` and `/contact`), the form starts about two screens down, behind decorative or repeated content. Pricing runs to 17 screen heights. The other big trust gap isn't a design flaw but missing content: **no phone number or email anywhere**, while the home page promises a "Local, real person you can call". Fix the order on those three pages and fill in the contact details, and it will read as a polished local studio within seconds.

## 2. Scorecard

| Area                               | Rating     | Why                                                                                                                                                                                                                       |
| ---------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First impression and trust         | Acceptable | The offer, the location and the real Hansen's work are clear on the first screen. There's no phone or email yet, and the footer says "Photographs, used as stand-ins".                                                    |
| Content amount and hierarchy       | Needs work | Home is 11.8 screens, pricing 17.1 and service pages 10–13.5. The audit and contact forms sit about 2 screens down.                                                                                                       |
| Touch and ergonomics               | Acceptable | Every target passes WCAG 2.5.8 (24px). Footer, breadcrumb and inline "More about" links are 32–36px, under the 44px comfort target. Primary buttons are 48–56px.                                                          |
| Layout and visual polish           | Acceptable | No overflow at any width. Stacked hero buttons have ragged widths, and the case study repeats a screenshot and a heading.                                                                                                 |
| Typography and readability         | Strong     | Body 16px+, inputs 16px, headings scale (the home h1 is 3 lines at 390, 4 at 320), and AA contrast throughout.                                                                                                            |
| Navigation                         | Strong     | The native modal menu has 56px rows, locks the page scroll, moves focus, closes on navigation and shows the current page. Anchors clear the sticky header.                                                                |
| Forms and conversion               | Acceptable | Labels are visible, types and `autocomplete`/`inputmode` are correct, errors are specific and data is kept. The forms are buried down the page, there's a hydration race, and WebKit has an error-summary scroll problem. |
| Performance                        | Strong     | Median LCP is 0.8–1.0s (home 2.1s), CLS 0, TBT 0–2ms, pages are 111–307 KB.                                                                                                                                               |
| Accessibility                      | Strong     | 0 axe violations on 21 states, one h1 per page, landmarks present, reduced motion respected, and text at 200% doesn't overflow.                                                                                           |
| Interruptions and technical basics | Strong     | No popups, banners, chat or autoplay. The viewport tag is correct, there are no console errors or failed requests, and WebKit shows no errors.                                                                            |

## 3. Findings, ordered by severity

There are no Critical findings: the primary action can be completed on every width and in both engines.

### H1: Contact form starts two screens down, behind a map

- **Severity:** High
- **Where:** `/contact`, all phone widths.
- **What's wrong:** the first screen is the heading, the lead and a large decorative map card with its place card and caption. "Send us a message" starts about 880px down, and step 1's "Next" button sits at 1,658px, about 2 screens at 390px.
- **Evidence:** `390-contact-first.png`; `390-contact-full.png`.
- **Why it matters:** someone who taps Contact wants to contact. The first screen shows a map they don't need and no way to reach Corbin, and contact details are still TBD.
- **Fix:** below `lg`, put the form section right after the hero lead, and move the map card under "Other ways to reach us" (or drop it on phones: `/about` and home already show the same map). Use `order-*` classes or a second render, so desktop keeps its side-by-side layout.
- **File:** `src/pages/contact.astro` (hero object and form section).
- **Effort:** S. **Desktop risk:** none if scoped below `lg`.

### H2: The free-audit form starts about 2.1 screens down, and the hero button doesn't reach it

- **Severity:** High
- **Where:** `/free-audit`, all phone widths. This is the primary conversion.
- **What's wrong:**
  - Before the first field, the page shows the hero, a tilted "Your website review" preview card (about 0.8 screens, and it repeats the "What we look at" section further down), then "The audit is: Free / No obligation / No spam" and "When you'll hear back".
  - The first field is at about 1,780px.
  - The hero's "Request my free audit" button links to `#request`. After tapping it, the first input is still 220px below the visible area (input top 887px in a 664px-tall view) and isn't focused.
- **Evidence:** `390-free-audit-full.png`; `chromium-audit-after-hero-tap.png`.
- **Why it matters:** the page's only job is this form. Every extra screen is a chance to bounce.
- **Fix:**
  1. Below `lg`, put the form straight under the hero lead.
  2. Move the preview card below the form, or hide it below `sm`, since "What we look at" already covers it.
  3. Keep "Free, no obligation" as one line beside the submit button.
  4. Point the hero link at the form's first field, or skip the hero button on phones once the form is directly below it.
- **File:** `src/pages/free-audit.astro`.
- **Effort:** M. **Desktop risk:** none if scoped.

### H3: Pricing is 17 screens long on a phone

- **Severity:** High
- **Where:** `/pricing` at 390px.
- **What's wrong:**
  - Nine plan cards each list 5–8 bullets.
  - Business automations alone takes 4.0 screens, one-time builds 2.9 and monthly plans 2.4.
  - The hero card stack repeats the four website plans for another screen.
  - The "On this page" jump links are 32px-tall text links.
- **Evidence:** `390-pricing-full.png` (14,407px tall at 390).
- **Why it matters:** an owner who comes to compare prices scrolls through walls of identical cards. Comparing two plans means scrolling between them.
- **Fix:**
  - Below `sm`, show the first 3 bullets of each card and put the rest in a `<details>` "Show everything included (6)". The content stays available.
  - Hide the hero card stack below `sm`.
  - Turn "On this page" into three 44px chip links, optionally sticky under the header.
  - This is the single biggest length saving on the site, roughly 17 down to 9 screens.
- **Files:** `src/components/pricing/PlanCard.astro`, `src/pages/pricing.astro`.
- **Effort:** M. **Desktop risk:** low (scope the collapse to small screens).

### M1: Stacked hero buttons have ragged widths

- **Severity:** Medium
- **Where:** every page with a hero action pair, at 320–430px.
- **What's wrong:** the two buttons wrap onto two lines at their own widths: on home the primary is about 270px wide and "See our work" about 150px. The closing CTA band, by contrast, stacks full-width buttons.
- **Evidence:** `390-home-first.png`, `390-services-*-first.png`.
- **Why it matters:** it looks unfinished next to the neat full-width band, and full-width buttons are easier to hit with a thumb.
- **Fix:** use `flex-col sm:flex-row` on the wrapper and `w-full sm:w-auto` on both buttons.
- **Files:** `src/components/home/HomeHero.astro:26`, `src/components/sections/PageHero.astro:44`.
- **Effort:** S. **Desktop risk:** none.

### M2: Contact error summary appears off-screen in WebKit

- **Severity:** Medium
- **Where:** `/contact` step 2, submitted empty, in WebKit (Safari's engine).
- **What's wrong:** focus moves to the "There are 2 things to fix" summary, but the page doesn't scroll to it. It sits 277px above the visible area, and the visitor sees only the email error. Reproduced twice; Chromium scrolls correctly.
- **Evidence:** `webkit-contact-errors-run1.png`, `-run2.png`.
- **Why it matters:** an iPhone user may not see the name error and may think the form is stuck.
- **Fix:** after `ref.current?.focus()`, call `ref.current?.scrollIntoView({ block: "start" })`; the 96px `scroll-padding-top` already clears the header. Confirm on a real iPhone, since Playwright's WebKit isn't iOS Safari.
- **File:** `src/components/forms/form-kit.tsx:147`.
- **Effort:** S. **Desktop risk:** none.

### M3: Native browser bubble instead of the site's errors if submitted before hydration

- **Severity:** Medium
- **Where:** `/free-audit` and `/contact`, both widths.
- **What's wrong:** the form islands hydrate `client:visible`. Tapping submit about 1s after the form scrolls into view showed Chrome's native "Please fill out this field" bubble and no inline errors. After 2.5s the site's own error summary and inline errors worked.
- **Evidence:** `chromium-audit-errors.png` (native bubble) and `chromium-audit-errors-hydrated.png`.
- **Why it matters:** on a slow phone the window is longer. The feedback is inconsistent and the bubble vanishes.
- **Fix:** hydrate the two forms with `client:idle` (or `client:load`). It's the same JS, loaded slightly earlier.
- **Files:** `src/pages/free-audit.astro:94`, `src/pages/contact.astro:50`.
- **Effort:** S. **Desktop risk:** none.

### M4: Home is 11.8 screens, with repeated content

- **Severity:** Medium
- **Where:** `/` at 390px.
- **Section heights (in screens):** hero 1.3, Hansen's 1.3, services 1.9, process 1.1, industries 1.4, area 1.7, FAQ 1.0, CTA 0.9.
- **What's wrong:**
  - The area section repeats the map shown on `/contact` and `/about`, plus a town list and four "Meet in person / market / answers" points.
  - The industries section uses four library stand-in photos.
- **Why it matters:** a skimmer gets the offer in the first three sections; the rest is repetition before the closing call to action.
- **Fix:** see the content recommendations in section 4. On phones, merge the area section into a two-line statement plus the town list (drop the map), and shrink industries to a 2×2 grid without photos until real local photos exist.
- **Files:** `src/components/home/WhyLocal.astro`, `src/components/home/Industries.astro`.
- **Effort:** M. **Desktop risk:** low if scoped.

### M5: Case study repeats a screenshot and a heading

- **Severity:** Medium
- **Where:** `/work/hansens-excavating`.
- **What's wrong:** the "What We Do" services screenshot appears in the hero and again in "What we built". "Results" is used as the section heading and again as the label directly under it.
- **Evidence:** `390-work-hansens-excavating-full.png`.
- **Why it matters:** it reads as padding on the only case study, which is the strongest trust asset.
- **Fix:** drop the second services screenshot (or use the mobile capture there), and rename the inner label (for example "Measured results").
- **File:** `src/pages/work/hansens-excavating.astro` (around line 184).
- **Effort:** S. **Desktop risk:** low.

### M6: Landscape: the sticky header takes 17% of the screen and the main button is below the fold

- **Severity:** Medium
- **Where:** all pages at 844×390.
- **What's wrong:** the header is 65px. The first primary button ends at 391–490px on every page, so it's below the fold.
- **Evidence:** `844-home-first.png`.
- **Fix:** add `@media (max-height: 30rem) { .site-header { position: static } }`, or reduce the header to 52px there.
- **File:** `src/styles/nav.css`.
- **Effort:** S. **Desktop risk:** none (desktop is taller).

### M7: "Book a call" doesn't book a call

- **Severity:** Medium
- **Where:** every hero, the CTA band and the footer.
- **What's wrong:** every "Book a call" links to `/contact`, where the booking link is `[TBD: booking link]`.
- **Why it matters:** the label promises a calendar and delivers a form. Once the booking link exists, point these straight at it; until then, consider labelling them "Ask a question".
- **Files:** `src/config/site.ts` (`secondaryCta`, `bookingUrl`).
- **Effort:** S. **Desktop risk:** same change on desktop (intended).

### M8: About page's first screen has no content, and the logo appears twice

- **Severity:** Medium
- **Where:** `/about`.
- **What's wrong:** the hero object is a large falcon tile (0.6 screens). It's followed by an empty grey 440px photo placeholder, and the logo appears again as a card in "Why Falcon Ridge".
- **Fix:** on phones, drop the falcon tile from the hero. Once the photo exists it belongs at the top. Remove the logo card from "Why Falcon Ridge".
- **Effort:** S. **Desktop risk:** low.

### M9: Footer and secondary links are under the 44px comfort target

- **Severity:** Medium, judgment call.
- **What's wrong:** footer links are 36px tall, breadcrumbs 36px, pricing "On this page" and "More about…" links 32px, home "Read the Hansen's case study" 24px, and the success panel's "Browse our services while you wait" 20px.
- **Rating:** all pass WCAG 2.5.8 through size or spacing, but they are fiddly with a thumb.
- **Fix:** add `min-height: 44px` with `display: inline-flex; align-items: center` to `.foot-link` and the inline "text link CTA" pattern. Footer columns grow by about 50px.
- **Files:** `src/styles/content.css` (`.foot-link`), `src/content/contact.ts:85` (render the link as an outline button).
- **Effort:** S. **Desktop risk:** footer gets slightly taller.

### L1: Primary button labels exist twice in the page text

- **Severity:** Low
- **Where:** every primary button.
- **What's wrong:** the hover text-roll renders the label twice. The second copy is `aria-hidden`, so screen readers are fine, but reader mode, no-CSS views, copy-paste and some crawlers see "Get a free website auditGet a free website audit". On touch screens the roll never plays.
- **Fix:** render the second label with CSS (a `data-label` attribute plus `::after { content: attr(data-label) }`), only inside `@media (hover: hover)`.
- **Files:** `src/components/ButtonLink.astro`, `src/styles/content.css`.
- **Effort:** S. **Desktop risk:** none visible.

### L2: Closing the menu with Escape drops focus to the page body in WebKit

- **Severity:** Low
- **Where:** the mobile menu.
- **What's wrong:** Chromium returns focus to the menu button; WebKit doesn't.
- **Fix:** add a `close` listener on the dialog that focuses `.menu-btn`.
- **File:** `src/components/site/MobileMenu.astro` (inline script).
- **Effort:** S. **Desktop risk:** none.

### L3: Home LCP is 2.1s

- **Severity:** Low
- **What's wrong:** the Lighthouse mobile median meets the 2.5s target but misses CLAUDE.md's own 2.0s bar. The LCP element is the Hansen's desktop screenshot: 960w WebP, 78 KB, shown at about 340px. Lighthouse estimates 102 KB of image savings.
- **Fix:** add 480w and 720w to `widths` and lower the WebP quality for the hero captures.
- **File:** `src/components/sections/HeroScreens.astro:28`.
- **Effort:** S. **Desktop risk:** none.

### L4: Every page shares one social preview image

- **Severity:** Low
- **What's wrong:** `og:image` is `/og/default.png` on every route, but CLAUDE.md asks for one per page. Links shared on phones (Messages, Facebook) all look the same.
- **Effort:** M. **Desktop risk:** none.

### L5: Hansen's own stats are prominent in our hero

- **Severity:** Low, judgment call.
- **What's wrong:** the home and case-study screenshots show "50+ years", "1,000+ projects" and "100% family owned" large at phone size. The caption says it's Hansen's site, but a skimmer could read them as Falcon Ridge's numbers.
- **Fix (optional):** crop the captures above the stat row, or keep them as they are; they are real and attributed.
- **Effort:** S.

**Checked and fine:**

- overflow at 320, 360, 390 and 430px and in landscape
- the 13px footer legal text
- hover-only effects (all decorative; press states exist)
- `100vh` use (none)
- safe areas (no `viewport-fit=cover`, so content stays inside the safe area)
- the visibility of the honeypot field (hidden off-screen and `aria-hidden`)

## 4. Content recommendations by page

| Page                    | Keep                                                                   | Cut / shorten / collapse / move                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home (11.8 screens)     | Hero, the Hansen's proof, the services list, the 4 FAQs, the CTA band  | **Move** the Hansen's mobile capture below the text so it doesn't repeat the hero's phone. **Collapse** the process to 4 one-line steps. **Industries:** drop the stand-in photos on phones and keep the 4 names with one line each. **Area:** drop the map on phones, keeping "Based in Lethbridge. We work across southern Alberta: Coaldale, Taber, Raymond…" plus one line "We can meet in person." Target about 8 screens. |
| Contact (5.8)           | The two-step form, "What happens after you send it", the success panel | **Move** the form directly under the hero; **move** the map under "Other ways to reach us" or drop it on phones (H1).                                                                                                                                                                                                                                                                                                           |
| Free audit (7.8)        | The form, "What we look at", "How it works", FAQs                      | **Move** the form under the hero; **cut** the preview card on phones, since it repeats "What we look at" (H2). Merge "The audit is…" and "When you'll hear back" into one line under the submit button: "Free, no obligation. We confirm within one business day."                                                                                                                                                              |
| Pricing (17.1)          | All plans and terms                                                    | **Collapse** bullets after 3; **hide** the hero card stack on phones; **use** chip jump links (H3).                                                                                                                                                                                                                                                                                                                             |
| Service pages (10–13.5) | Hero objects, problem, included, process, FAQ                          | **Collapse** "What's included" after 4 items on phones. Many FAQ answers are 6–9 lines but sit inside accordions, which is acceptable. On Business automations, "What we can set up for you" (1.8 screens) could become 6 one-line items with a "More" toggle.                                                                                                                                                                  |
| About (8.4)             | "Hi, I'm Corbin", the commitments, "Where I work"                      | **Cut** the falcon tile on phones and the second logo card (M8). This needs input: the photo, years of experience, background, why the business started and the name story.                                                                                                                                                                                                                                                     |
| Case study (8.5)        | The facts table, the challenge, "What we built", the live-site link    | **Cut** the repeated services screenshot; **rename** the inner "Results" label (M5). Results and testimonial need input, and must be real ones only.                                                                                                                                                                                                                                                                            |
| FAQ, Privacy, Terms     | Everything                                                             | Long answers are acceptable inside accordions; legal pages are fine as they are.                                                                                                                                                                                                                                                                                                                                                |

## 5. Needed before launch

Visible placeholders render as red dashed `[TBD: …]` boxes, so a visitor won't mistake them for real content. They do look unfinished.

- **Launch-blocking:**
  - **Phone and email.** These show as TBD in the footer on every page and on `/contact`.
  - **The home page says "Local, real person you can call" with no number to call.**
  - Once the phone exists, add a tap-to-call link in the mobile menu and on `/contact`.
- **Booking link.** It's TBD; "Book a call" currently goes to `/contact` (M7).
- **Form endpoint.** It isn't connected; the forms show the not-connected note.
- **Prices.** 11 plan prices, automation pricing and 7 payment terms are TBD on `/pricing`, with more TBDs in the FAQ.
- **Audit turnaround time** on `/free-audit`.
- **About:**
  - photo of Corbin
  - years of experience
  - background
  - why the business started
  - the story behind the name
  - confirmation of the service-area list
- **Case study:** the original brief, results (real and verifiable only) and a testimonial (only if Hansen's gives one).
- **Privacy and terms:**
  - review date
  - email provider
  - retention period
  - analytics choice
  - privacy contact email
- **Photos:**
  - The 4 industry photos are library stand-ins.
  - **The footer on every page says "Photographs, used as stand-ins:"**, which reads as unfinished to a visitor.
  - Replace them with real local photos, or remove the photos and that line.
- **Google Business Profile URL**, for `sameAs` in the schema.
- **Social images:** per-page OG images (L4).

## 6. Fix plan

**Quick wins (an hour or two, low risk):**

1. M1: full-width stacked hero buttons on phones.
2. M3: forms hydrate with `client:idle`.
3. M2: scroll the error summary into view (then confirm on an iPhone).
4. L2: return focus to the menu button on close.
5. M6: non-sticky or shorter header in landscape.
6. M9: 44px footer and inline CTA links.
7. L1: CSS-only label roll, only on devices that can hover.
8. M5: remove the duplicate case-study screenshot and heading.
9. L3: smaller hero image widths.

**High impact (half a day to a day):**

1. H2: form first on `/free-audit`.
2. H1: form first on `/contact`.
3. H3: collapsible plan cards and chip navigation on `/pricing`.
4. M4 and M8: trim home and about for phones.

**Polish:**

- L4 per-page OG images.
- M7 "Book a call" label or link.
- L5 hero capture crop.
- Collapsing "What's included" on service pages.

## 7. What's working (don't change)

- **No horizontal overflow** at any width or in landscape, in either engine.
- **Accessibility:** 0 axe violations across 21 states. One h1 per page, landmarks and a skip link. Text at 200% doesn't overflow, and reduced motion leaves no animations running.
- **Performance:** Lighthouse mobile 99–100 on every page tested. CLS 0, TBT about 0, pages 111–307 KB, WebP with `srcset` and dimensions.
- **Mobile menu:**
  - native modal dialog with a 44×44 toggle and 56px rows
  - locks background scroll and moves focus in
  - Escape closes it and it closes on navigation
  - back restores the scroll position
  - shows the current page
  - keeps Home in the menu, with the primary action at the bottom
- **Forms:**
  - visible labels and 16px inputs (no iOS zoom)
  - `type=email/tel` and `inputmode` set
  - `autocomplete` set to name, email, tel, organization and url
  - specific errors next to each field, plus a summary
  - entered data kept on Back and after errors
  - an unmistakable success panel
  - the contact form's two steps (step 2 heading takes focus)
- **Anchors:** links land clear of the sticky header (`scroll-padding-top`).
- **Visual system:** consistent tokens, radii and button styles. Real Hansen's screenshots are clearly labelled, and the Google Business Profile mock is clearly marked "Example".
- **No interruptions:** no cookie banner, chat widget, popups or autoplay.

## 8. Not verified, and a real-phone checklist

**Not verified here:**

- real iOS Safari and Android Chrome (only Playwright WebKit and Chromium emulation)
- the on-screen keyboard covering fields (emulation doesn't open a keyboard)
- VoiceOver and TalkBack reading order
- real network conditions
- live form submission (the endpoint is TBD; no real submissions were made)
- how the social share preview renders in apps
- iOS dynamic toolbar behaviour

**Checklist for a real iPhone (Safari) and an Android phone (Chrome):**

1. Open `/contact`, go to step 2, tap Send with everything empty. **Does the page scroll up to "There are 2 things to fix"?** (M2)
2. Tap into each field on `/free-audit` and step 2 of `/contact`. Is the field, and the Send button, visible above the keyboard?
3. Open the menu, scroll inside it, close it with the X, and check that focus and position are sensible. Turn on VoiceOver or TalkBack and step through it.
4. Rotate to landscape on the home page. Can you see the main button without scrolling? (M6)
5. Long-press and share the home page in Messages. Check the preview image and title.
6. Set the phone's text size to the largest setting and check home, pricing and contact.
7. Turn on Reduce Motion and check that the hero objects and reveals are still and that the content is visible.
8. On mobile data, load `/` from a cold start. Does the Hansen's screenshot appear quickly?
9. Submit the audit form right after it scrolls into view. Do you get the site's inline errors, or the browser's own bubble? (M3)
