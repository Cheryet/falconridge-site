# Falcon Ridge Media: Sitemap

Every page has one job: move a Lethbridge-area business owner one step closer to booking a call or requesting the free audit. Items marked **(Launch)** ship in v1. Items marked **(Phase 2)** come once there is content to fill them. Guesses still to confirm with Corbin are marked **[confirm]**.

## Primary navigation

Home · Services · Work · Pricing · About · Contact, plus a persistent **"Get a free website audit"** button.

## Pages

### 1. Home `/` (Launch)

Goal: in five seconds, a visitor knows who we are, who it's for, and what to do next.

1. Hero: one-line promise for local businesses in Lethbridge and southern Alberta, short subline, primary CTA (free audit) and secondary CTA (see our work).
2. Trust strip: "Based in Lethbridge", "Local, real person you can call", "Fast, mobile-first sites", "Plain-language pricing". No logos or stats we can't back up.
3. Services overview: six cards linking to each service page.
4. Featured work: Hansen's Excavating case study card with before/after or screenshot.
5. How it works: four steps (Discovery call, Design, Build and launch, Care and grow).
6. Why a local studio: short section on being in Lethbridge, meeting in person, knowing the market.
7. Industries we serve: trades, restaurants, retail, service companies (links to Phase 2 industry pages once they exist).
8. FAQ teaser: three to four top questions.
9. Closing CTA band: free audit form or book a call.

### 2. Services `/services` (Launch)

Overview of all services, grouped as **Build and care** (design, redesign, hosting and maintenance) and **Grow and save time** (GBP, local SEO, AI search visibility, business automations). Each links to its own page.

Each service page follows the same template: problem it solves, what's included, process, who it's for, a related FAQ, pricing hint ("starting at" or link to Pricing), CTA. Each also gets `Service` schema.

- `/services/web-design` Website design (Launch)
- `/services/website-redesign` Website redesign (Launch)
- `/services/hosting-maintenance` Hosting and care plans (Launch)
- `/services/google-business-profile` Google Business Profile setup and optimisation (Launch)
- `/services/local-seo` Local SEO (Launch)
- `/services/ai-search-visibility` AI search visibility: showing up in ChatGPT, Gemini, Perplexity, Google AI Overviews (Launch; this is a differentiator, give it real depth)
- `/services/business-automations` Business automations: routine office work handled automatically (email enquiries sorted with draft replies the owner approves, leads logged, quote requests into a calendar, review requests, invoice reminders). Grouped under Grow and save time. Never name the underlying tool on the site. Pricing [TBD].

### 3. Work `/work` (Launch)

Portfolio grid. Starts with one case study; add concept or spec projects only if clearly labelled as concepts. **[confirm]** whether Corbin wants to build two or three labelled concept sites for credibility.

- `/work/hansens-excavating` (Launch): Client, industry, the challenge, what we built, results (only real, verifiable ones), screenshots on desktop and mobile, link to live site, testimonial if Hansen's provides one. **[confirm] live URL and whether a quote is available.**

### 4. Pricing `/pricing` (Launch)

Transparent "starting at" packages build trust with small-business owners. Suggested structure **[confirm all numbers with Corbin]**:

- **Starter site** (one to five pages, template-based design, GBP setup): one-time fee.
- **Business site** (custom design, up to ten pages, local SEO foundations): one-time fee.
- **Care plan** (hosting, updates, backups, small edits, monthly check-in): monthly fee.
- **Grow plan** (care plan plus ongoing local SEO and AI visibility work): monthly fee.
  Plus: what's included in every project, payment terms, and a FAQ on ownership (the client owns their domain and content).

### 5. About `/about` (Launch)

Corbin's story as a software developer who builds for local businesses, why Falcon Ridge, values (honest pricing, fast responses, no lock-in), photo of Corbin **[confirm he wants a photo]**, service area, CTA.

### 6. Contact `/contact` (Launch)

Short form (name, business, email, phone, website if any, what they need, budget range optional), business email and phone in text, service area, response-time promise, option to book a call (Google Calendar appointment schedule, since Corbin has Workspace). Form posts to Corbin's Workspace inbox.

### 7. Free website audit `/free-audit` (Launch)

Lead magnet and the landing page Corbin will link in local outreach emails. Form: business name, current website URL (or "I don't have one"), email. Explains what they get: a short, plain-language review of speed, mobile, Google listing, and AI search presence. This page directly serves Task 2 (first sale).

### 8. FAQ `/faq` (Launch)

Cost, timelines, who owns the site, hosting, what clients need to provide, changes after launch, contracts, payment. Marked up with `FAQPage` schema.

### 9. Legal (Launch)

- `/privacy` Privacy policy (Canada PIPEDA and Alberta PIPA aware; covers form submissions and analytics)
- `/terms` Terms of service

### 10. Utility (Launch)

- `404` page with links back to Home, Services, Contact
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`

## Phase 2

- `/web-design-lethbridge` and `/web-design-southern-alberta` location landing pages (also cover nearby towns such as Coaldale, Taber, Raymond, Cardston, Fort Macleod, Pincher Creek, Medicine Hat **[confirm service area]**).
- `/industries/trades`, `/industries/restaurants`, `/industries/retail`, `/industries/service-businesses`: industry pages with tailored pain points and examples.
- `/blog` (or `/insights`): local SEO and AI visibility articles; good for ranking and for AI citations.
- `/process`: a standalone, deeper version of "How it works" if Home gets too long.
- `/testimonials`: once there are three or more real ones.

## Footer (every page)

Logo, one-line description, NAP (name, Lethbridge address or "Serving Lethbridge and southern Alberta", phone, email) kept identical to the Google Business Profile, service links, Work, Pricing, About, Contact, Free audit, Privacy, Terms, copyright.
