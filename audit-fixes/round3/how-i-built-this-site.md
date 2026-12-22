# Proposed case study: How I built this site (draft, not on the site)

Needs Corbin's approval before it becomes a page. It is a second card on /work and its own page at /work/this-site.
The Work link stays on Hansen's until there are three projects.
Every number below was measured on 2026-12-17 on the local production build (`astro build`, served by `astro preview`),
not on the live domain. **Measure again on falconridgemedia.ca at launch** and replace the numbers and the date.

## The goal

A website a busy business owner can use on a phone between jobs. The prices are in plain view, it loads quickly on a
weak signal, and Google and AI tools can read it easily. It also has to be proof of what I sell.

## Key decisions

- **Static pages.** Every page is built ahead of time as plain HTML. JavaScript loads only on the two forms.
- **Published prices.** Every package shows a "starting at" price, so you know the ballpark before you ask.
- **No tracking cookies.** Nothing on the site follows you around, so there's no cookie banner.
- **Written for people and for AI tools.** Each service page answers the main questions directly. Structured data
  describes the business, its services and its FAQs, and a plain-language `llms.txt` file summarises the site for AI assistants.
- **One person answering.** The forms go straight to my inbox, and I reply within one business day.

## Accessibility

- The target is WCAG 2.2 AA.
- axe-core ran on all 19 pages at six screen widths (320 to 1920px): 114 checks with 0 violations.
- Both forms were completed by keyboard alone, including the error and success states. Errors are listed at the
  top, linked to their fields and announced to screen readers.
- Tool: axe-core (WCAG 2.0/2.1/2.2 A and AA rules plus best practices), 2026-12-17.

## Speed

- Lighthouse 13.8.0 mobile ran on all 19 pages, 2026-12-17.
- **Performance, Accessibility, Best Practices and SEO: 100 on every content page.** The 404 page scores 69 for SEO
  because it is deliberately kept out of search results.
- Largest Contentful Paint: 0.8 to 1.6 s. Cumulative Layout Shift: 0. Total Blocking Time: 0 to 20 ms.
- Page weight: 104 to 261 KB for content pages. The two form pages are about 534 KB, because of the spam-protection
  script.

## What it doesn't claim

No visitor numbers, rankings or enquiry counts. Those will only be added once they've been measured.
