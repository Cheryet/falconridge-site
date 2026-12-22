# Design: Falcon Ridge Media

The locked system, set by the Hallmark redesign on 2026-12-15. Every page shares it. Read with `CLAUDE.md` (rules, voice, quality bar) and `docs/sitemap.md` (routes). Change it on purpose; this file is the rule.

## System

- Genre: editorial · Shape of Home: Split Studio (text on one side, proof on the other, the proof keeps the right side) · job: hire (the enquiry, after the work)
- Theme: Navy and Gold in OKLCH (by request, 2026-12-15): navy primary, gold accent, light paper surfaces
- Hero: Banner on every route (Home: `HomeHero`; inner pages: `PageHero` on the sky field). Nav: one-line masthead (links left and right, wordmark centred). Footer: a mast (the wordmark large over the links, photo credits, legal line).
- Signature: the real Hansen's Excavating site shown big (captures in product slots, never in drawn browser or phone frames), and `ServiceAreaMap`, the towns served placed by their real coordinates.

## Tokens

`src/styles/tokens.css` is the source of truth (`:root` for the project's shadcn names and the scale, `@theme static` for Hallmark roles). Use the utilities:

- Paper and ink: `bg-paper`, `bg-paper-2`, `bg-card`, `text-ink`, `text-ink-2` (secondary text), `text-ink-3`, `border-rule`, `border-ink` (a rule that opens a list).
- Colour: `bg-field` + `border-field-rule` (the sky field), `bg-deep` + `text-deep-foreground` / `text-deep-muted` / `border-deep-rule` (the deep band), `text-signal`, `text-link`, `bg-primary` (the one filled button).
- Never raw hex, rgb or Tailwind palette colours. Never `#fff` or `#000`.

## Type

- Plus Jakarta Sans 800 for h1 and h2, 600 for h3 and h4 (`base.css` sets the sizes on the elements: h1 `--text-display` up to 88px, h2 `--text-section` up to 56px, h3 `--text-title` 26px). Do not put Tailwind size or weight classes on h1 or h2; use `max-w-[NNch]` to shape the line breaks. Three weights only: 400, 600, 800.
- Inter for everything else. Body 16 to 17px; `.lead` for the one line under a head (`text-ink-2`). Labels, captions and table heads: the body face, `text-sm` or `text-[0.9375rem]`, sentence case, never uppercase, never tracked, never mono.
- A component whose h1 or h2 renders an expression ends with a scoped `<style>h1, h2 { overflow-wrap: break-word; min-width: 0; text-wrap: balance; }</style>` (Hallmark gate 50; the linter reads rules per file).
- Curly apostrophes in text written in markup (`Hansen’s`), no em or en dashes anywhere.

## Layout

- `container-page` (1440 max, 64px gutters, 1312 content) inside every section; `grid-12` for the twelve columns (32px gap). Place parts with `col-span-12 lg:col-span-N lg:col-start-N`.
- Rhythm: `section` (72px top and bottom), `section-l` (88px), `band` (120px, for a change of paper). Mix them; never the same gap every time.
- A section is one piece of real content shown at its best: a head block (h2 of six words or fewer, one lead line) beside or above a body with mass (a capture or photo 360px tall or more, a list of three or more rows across eight or more columns, a grid of three or four items, or a statement at section size). No narrow text block with an empty right half.
- Compositions in use: Split (text and proof, 4/8, 5/7, 7/5), Rows (full-width rows 72 to 120px under a `border-ink` top rule, title at `text-xl` on the left, line on the right), Grid (three or four items with photographs), Table, Band. Never two neighbours with the same skeleton. No three equal icon cards. No card inside a card.
- Under 64rem everything stacks in reading order. No horizontal scroll from 320 to 1920.
- About runs on one shared axis (2026-12-21): every head on columns 1 to 5, every body (the hero portrait, the letter, the commitment lines, the map). The "Why Falcon Ridge" band was removed at Corbin's request (2026-12-21) on columns 7 to 12. No centred sections on that page.

## Pictures

- Captures of the real Hansen's site: `src/assets/work/*.png`, inside `<div data-slot="…" data-kind="product" data-alt="…" class="aspect-[w/h] rounded-lg">` with Astro `<Image>`. No browser bars, traffic lights or device frames.
- Library photos: `src/config/photos.ts` (credited in the footer automatically). Use `data-kind="photo"`, `data-alt` naming what Corbin's own photo should show, `style="object-position: …"`. Big or not at all: 4:5 in a grid, or six columns 440px tall. No drawn illustrations of scenes or objects; SVG only for icons, the logo and maps or diagrams of real data.

## Controls

- Primary: `ButtonLink` default, chosen 2026-12-16 (option C): navy with a 3px gold base line and a gold arrow; on hover the label rolls up and returns in gold. On navy surfaces (`.bg-deep`) it flips to gold with navy text. 48px in page bodies, `size="xl"` (56px) in the closing band. One filled primary per screen; secondary is the outline button.
- Secondary: `variant="outline"` (on the field add `class="border-ink-3 bg-transparent hover:bg-sky-horizon"`), or a text link (`text-link underline underline-offset-4 hover:no-underline`). On the deep band: `variant="highlight"`.
- No arrows glued to link text, no middle-dot-joined meta strings (`A · B · C`), no eyebrow labels over headings, no status dots.

## Motion

Calm and purposeful (approved by Corbin 2026-12-16, replacing "Still"). One easing family (`--ease-out`, expo-out; `--ease-in` only for things leaving), durations from tokens: micro 120ms (press), short 220ms (hover, menus), long 420ms (reveals), settle 720ms (hero objects). Allowed: the cross-document page fade, one scroll-reveal pattern (`[data-reveal]`, fade and 12px rise, content visible with JS off), hero objects easing into their tilt, the map pin drop and the gold route drawing in once, underline and colour transitions, a 1px button press, a 4px card lift or arrow slide, the mobile menu sheet, the Services menu, the FAQ opening (the plus turns into a minus). Shared contract for reveals is documented at the top of `src/styles/motion.css`. Only transform and opacity move (plus colour on hover; the FAQ height via `::details-content` behind `@supports`). Nothing loops except a sending spinner. Every animation stops under `prefers-reduced-motion: reduce`. Focus rings appear instantly.

Showcase moments (Corbin, 2026-12-17; each needs a one-line reason it helps the visitor, or it goes). 1. **Automation steps** on the Automations hero (`HeroAutomation.astro` `demo`, `src/scripts/automation-demo.ts`): when the diagram comes into view, one enquiry plays through the six steps once (gold ring on the current step, later steps faded, "Quote request" turns gold), about 4.5 seconds, then it settles back. Opacity and a ring only. A panel with a sample email and Approve and Edit buttons was tried and removed (Corbin, 2026-12-17). Reduced motion, JS off: the static diagram. 2. **Shared screen** (homepage hero and case study hero; `HeroScreens` `shared`, `src/scripts/shared-screen.ts`): the Hansen's desktop screen carries between the two heroes (shared view transition) only when it is on screen on both sides. A scroll-tied pan of the full Hansen's page was tried and removed (Corbin, 2026-12-17: too much movement). 3. **Process line** (Home, How it works, CSS only): a gold dotted line draws from step 1 to step 4 as the section scrolls, each number turning gold as it arrives; down the left gutter when stacked, along the top edge four across; never through text. 4. **Small touches**: link cards lift or darken their border and move the arrow 3–4px, also on tap; buttons press 1px over `--dur-micro`; a form crossfades from sending to success in place, without moving the page; scroll fade-ins only on section headings.

## Feedback

Every action the visitor takes gets a visible result: success and failure states on every form, a sending state on every submit, errors next to the field and in a summary. Never leave someone guessing whether something worked.

## Shared components (page builders: read-only, ask the lead to change)

`layouts/BaseLayout.astro` · `site/Header.astro` (one Main nav, the Services menu in `site/ServicesMenu.astro` on the native popover), `site/Footer.astro`, `site/MobileMenu.astro` (native modal dialog, no React) · `sections/PageHero.astro` (Banner hero, slot for a facts row) · `sections/SectionHeader.astro` · `sections/ServiceList.astro` (services as rows) · `sections/FAQ.astro` (rows, head on four columns; pass `faqPage(items)` to BaseLayout once per page) · `sections/CTABand.astro` (the deep close, last section of every page) · `sections/AreaMapCard.astro` · `sections/PointGrid.astro` · `sections/StepLine.astro` · `sections/Breadcrumbs.astro` · `ButtonLink.astro` · `Tbd.astro` (visible `[TBD: …]` for open decisions; never invent a value) · `config/site.ts`, `config/photos.ts` · `styles/*`.

## Copy

Plain, short, second person, Canadian spelling, no hype. Hero: a head of seven words or fewer and one line of twelve or fewer. Section heads say what the visitor sees, never a category label. About 80 words per screen at most. Page copy lives in `src/content/<page>.ts`. Never invent testimonials, stats, results, client names or prices.

## Checks

`node ~/.claude/skills/hallmark/scripts/sloplint.mjs <files> --genre editorial --render --url http://localhost:<port>/<route>` with `HALLMARK_PUPPETEER` pointing at a puppeteer-core install; fix every FAIL, fix or waive every REFLEX. Then `npx astro check` and `npx eslint .`.

## Colour update, 2026-12-15: prairie gold

- Paper leans cream (`oklch(97.4% 0.009 85)`), not cool grey. Ink and the sky field are unchanged.
- Sky blue (`signal`) stays the only action colour: filled buttons, links, check icons.
- Prairie gold (`gold`, `oklch(83% 0.13 85)`) is the warm second colour, as a fill only: the deep band's button, the map's Lethbridge halo. Never text on paper.
- `gold-ink` (`oklch(50% 0.105 68)`) is the gold as text: list and step numbers, the pricing emphasis word, the map's Lethbridge dot.
- `wheat` is a warm field for one band per page at most (Home: "From first call to live site"), with `wheat-rule` for its lines.
- The deep band is a bluer navy (`oklch(27% 0.035 256)`). Headings are weight 700.

## Palette and heroes, 2026-12-15 (supersedes the prairie-gold note above)

- Palette is **Navy and Gold**: white paper, navy ink, navy for the name band, the map and the closing band; brass gold
  (`gold`) is the action colour on navy and the map's Lethbridge; `gold-ink` is gold as text on white. No sky blue, no wheat.
- Every hero is light (`paper-2`) in the "Svelte" style: a quiet headline, one lead line and the actions on the left, and
  ONE object on the right set in perspective with `--shadow-object`, with the dotted gold Highway 3 route behind it.
  - Home: `HomeHero`. Inner pages: `PageHero` with the `object` slot.
  - Objects: `HeroScreens` (real Hansen's captures, only where Hansen's honestly got that service), `HeroMark` (the falcon),
    the tilted `ServiceAreaMap`, or a sheet built from the page's own content (`services/HeroSheet`, `pricing/PlanStack`).
  - FAQ, legal and 404 heroes are text only over the route line.

### Service-area map

One component, `src/components/sections/AreaMapCard.astro`, everywhere the area is shown. `variant="hero"` (Contact, Local SEO) tilts the map and puts the Lethbridge place card in front; `variant="flat"` (Home, About) sits square-on with no card. Roads, rivers and lakes are real OpenStreetMap geometry in `src/data/area-map.ts` (generated; do not hand-edit). Keep the "© OpenStreetMap contributors" credit in the caption: the ODbL licence requires it. Colours are the `--color-map-*` tokens; highways are gold, Lethbridge has the only pin.
