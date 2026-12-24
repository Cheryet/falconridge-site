# CLAUDE.md: Falcon Ridge Media website

Marketing site for **Falcon Ridge Media**, a small web studio in Lethbridge, Alberta that builds and grows websites for local businesses. Domain: `falconridgemedia.ca`. Owner and sole developer: Corbin.

The site has two jobs, in order:

1. Make a local business owner trust us enough to book a call or request a free audit.
2. Be living proof of what we sell: fast, accessible, well-ranked, and easy for AI assistants to understand.

Items marked **[TBD]** are open decisions. Do not invent values for them; ask, or leave a clearly marked placeholder.

## Audience

Owners of small local businesses in Lethbridge and southern Alberta: trades, restaurants, retail shops, service companies. Mostly non-technical, busy, often on a phone, sceptical of agencies. They want: a real local person, clear prices, a site that brings calls, and no jargon.

## Services (each has its own page)

Website design · Website redesign · Hosting and care plans · Google Business Profile setup · Local SEO · AI search visibility (showing up in ChatGPT, Gemini, Perplexity, Google AI Overviews) · Business automations (sorting enquiries, drafting replies for the owner to approve, follow-ups; never name the tool behind it on the site).

Full page list, section order and launch scope: see `docs/sitemap.md`. Treat it as the source of truth for routes.

## Brand and voice

- Feel: professional, trustworthy, calm, local. Small-agency quality without big-agency attitude.
- Voice: plain language, short sentences, second person ("your business"). Explain technical terms the first time. No hype words ("revolutionary", "cutting-edge", "synergy").
- Canadian spelling (colour, optimise, centre). Prices in CAD.
- Palette: **Navy and Gold** (chosen 2026-12-15, replacing Steel and Sky). Tokens live in `src/styles/tokens.css`; components use only token classes, never raw hex. Light only until a dark mode is designed.
- Type: Plus Jakarta Sans (headings) and Inter (body), self-hosted via `@fontsource-variable`.
- Logo: exists. Source files in `../Logo/`; web copies in `public/logo.svg`, `public/logo-white.svg`, and the falcon mark as `public/favicon.svg`.
- How pages should look and be built: `docs/design.md`.
- Motion: calm and purposeful, approved 2026-12-16 (rules in `docs/design.md` under Motion). Always respect `prefers-reduced-motion`.
- Feedback: every form and action shows clear success and failure states.

## Content rules (hard)

- Never invent testimonials, client names, logos, stats, awards, review counts or results. Only Hansen's Excavating is a real past project (spelled **Hansen's**).
- Concept or sample work must be labelled "Concept" wherever it appears.
- NAP (name, address or service area, phone, email) must be identical everywhere on the site and match the Google Business Profile. Keep it in one config file (`src/config/site.ts`) and import it.
- Every page ends with a clear call to action (free audit or contact).

## Tech stack

Decided 2026-12-15:

- Astro 7 (static output) + React integration, TypeScript strict, Tailwind CSS 4, shadcn/ui (base-ui) components, and 21st.dev components rebuilt on our tokens. React components render to static HTML; only islands ship JS. Page copy lives in typed `src/content/*.ts` files.
- Node 24 (`.nvmrc`). Astro 7 needs Node 22.23+.
- Minimal client JS. React islands only where interaction is needed (the two forms). The mobile menu and Services menu are native `<dialog>` and `popover`, with tiny inline scripts.
- Images through Astro's `<Image>` (AVIF/WebP, explicit width and height).
- Forms: Vercel Functions in `api/` (`/api/audit`, `/api/contact`) that email the inbox through Resend, with honeypot and Cloudflare Turnstile spam protection. Decided 2026-12-16; setup and env vars in `docs/launch.md`.
- Analytics: Vercel Web Analytics via `@vercel/analytics` (Corbin, 2026-12-24), cookieless, so no cookie banner. Loaded on every page from `src/scripts/analytics.ts`; custom events: Phone tap, Email click (with placement header/footer/page), Contact form sent, Free audit sent. Never send names, emails, phone numbers or message text in events. Named on /privacy under Analytics.
- Booking: no booking link for now (Corbin, 2026-12-16: no calendar access). Secondary CTAs read "Ask a question" and go to /contact; setting `bookingUrl` in `src/config/site.ts` brings "Book a call" back everywhere.

## Hosting

**Vercel Pro** (chosen by Corbin 2026-12-16; Vercel Hobby is non-commercial only). The project moved to Pro before launch (Corbin, 2026-12-21). Domain registered at Namecheap; DNS is managed in Cloudflare (Corbin, 2026-12-17). Records pointing at Vercel must be "DNS only" (grey cloud), never proxied. Keep the build platform-agnostic (static output, functions isolated in `api/`, Web-standard Request/Response, no SDKs) so switching is cheap.

## Quality bar (treat as acceptance criteria)

- Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO, on mobile.
- Core Web Vitals: LCP < 2.0s, CLS < 0.05, INP < 200ms on a mid-range phone.
- WCAG 2.2 AA: colour contrast 4.5:1 for body text, visible focus, keyboard navigable, alt text on every meaningful image, form labels and errors announced.
- Works at 360px wide with no horizontal scroll.
- Page weight under 500 KB on first load for content pages.

## SEO and AI visibility (every page)

- Unique `<title>` (under 60 chars) and meta description (under 155 chars) that name the service and "Lethbridge" where natural.
- One `<h1>` per page, logical heading order.
- Canonical URL, Open Graph and Twitter card tags, OG image per page.
- JSON-LD: `ProfessionalService` (or `LocalBusiness`) with NAP, `areaServed` and `sameAs` on every page; `Service` on service pages; `FAQPage` on FAQ sections; `BreadcrumbList` on nested pages.
- `sitemap.xml` generated at build, `robots.txt` that allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended), and `/llms.txt` with a plain summary of the business, services, area and key URLs.
- Write content AI can quote: direct answers near the top of sections, real specifics (area served, what's included, price ranges).

## Conventions

- Components in `src/components/`, layouts in `src/layouts/`, pages in `src/pages/`, long-form content in `src/content/`.
- One `BaseLayout` handles head tags, schema, nav, footer. Pages pass title, description and schema props.
- Reusable sections (Hero, CTA band, ServiceCard, FAQ, CaseStudy) are components with typed props.
- Keep copy out of components where practical so it can be edited without touching markup.

## Commands

Use Node 24 (`nvm use`).

- `npm run dev`: dev server
- `npm run build`: type check (`astro check`) then static build to `dist/`
- `npm run preview`: serve the build
- `npm run check`: type check only
- `npm run lint`: ESLint (TypeScript, Astro, jsx-a11y)
- `npm run format` / `format:check`: Prettier

## Before saying a task is done

Run the build and type check, check the changed page at 360px and desktop widths, and confirm no new accessibility or contrast failures.

## Guardrails

- Don't change DNS, deploy to production, or connect the domain without Corbin's go-ahead.
- Don't add tracking, chat widgets, or third-party scripts without asking.
- Don't commit secrets. API keys go in environment variables.
- Never rename, move or delete anything in `public/email/`. Sent emails load those files (signature and reply images) from falconridgemedia.ca, so changing a path breaks emails already in people's inboxes. Add new files instead.
