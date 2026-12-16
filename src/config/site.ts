/**
 * Single source of truth for business details (NAP), navigation and the service list.
 * NAP must match the Google Business Profile exactly. Import from here; never hard-code.
 *
 * Values marked TBD are open decisions (see CLAUDE.md). Do not invent them.
 * Use `isTBD()` before rendering or putting a value in schema: the UI shows a visible
 * placeholder, and schema leaves the field out.
 */

export const TBD = "TBD" as const;
export const isTBD = (v: string | undefined | null): boolean => !v || v === TBD || v.startsWith("TBD");

export const site = {
  name: "Falcon Ridge Media",
  url: "https://falconridgemedia.ca",
  tagline: "Websites for local businesses in Lethbridge and southern Alberta.",
  description:
    "Falcon Ridge Media is a small web studio in Lethbridge, Alberta. We design, build and look after websites for local businesses, and help them get found on Google and in AI search.",
  owner: "Corbin",
  locale: "en-CA",

  // NAP: TBD until Corbin confirms. Must match the Google Business Profile.
  email: TBD as string, // e.g. hello@falconridgemedia.ca [TBD]
  phone: TBD as string, // display format, e.g. "403-555-0100" [TBD]
  phoneHref: TBD as string, // tel: format, e.g. "+14035550100" [TBD]
  address: {
    // Service-area business: no street address shown unless Corbin decides otherwise. [TBD]
    locality: "Lethbridge",
    region: "AB",
    regionName: "Alberta",
    country: "CA",
    postalCode: TBD as string,
    street: TBD as string,
  },
  serviceAreaText: "Serving Lethbridge and southern Alberta",
  // Signature detail: small mono location tags. City centre coordinates (public), not a street address.
  // [TBD: confirm service area] from docs/sitemap.md Phase 2 list.
  areaServed: [
    "Lethbridge",
    "Coaldale",
    "Taber",
    "Raymond",
    "Cardston",
    "Fort Macleod",
    "Pincher Creek",
    "Medicine Hat",
    "Southern Alberta",
  ],
  // Social / profile URLs for schema sameAs. [TBD] Add the Google Business Profile URL once it exists.
  sameAs: [] as string[],
  // Google Calendar appointment schedule link. [TBD]
  bookingUrl: TBD as string,
  // Promise shown on Contact, the audit page and the closing call to action. Confirmed by Corbin 2026-12-16.
  responseTime: "within one business day",
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = { label: "Get a free website audit", href: "/free-audit" } as const;
export const secondaryCta = { label: "Book a call", href: "/contact" } as const;

export type ServiceGroup = "build" | "grow";
export type Service = {
  slug: string;
  href: string;
  title: string; // full name, used for page h1 and schema
  shortTitle: string; // card and nav label
  summary: string; // one sentence for cards and meta
  group: ServiceGroup;
  icon: string; // lucide icon name, rendered by ServiceIcon
};

export const services: Service[] = [
  {
    slug: "web-design",
    href: "/services/web-design",
    title: "Website design",
    shortTitle: "Website design",
    summary: "A fast, mobile-first website that tells people what you do and makes it easy to call you.",
    group: "build",
    icon: "monitor-smartphone",
  },
  {
    slug: "website-redesign",
    href: "/services/website-redesign",
    title: "Website redesign",
    shortTitle: "Website redesign",
    summary: "Turn an old, slow or hard-to-update site into one that works on phones and brings in enquiries.",
    group: "build",
    icon: "refresh-cw",
  },
  {
    slug: "hosting-maintenance",
    href: "/services/hosting-maintenance",
    title: "Hosting and care plans",
    shortTitle: "Hosting and care",
    summary: "Fast hosting, updates, backups and small edits, so your site keeps working without you thinking about it.",
    group: "build",
    icon: "shield-check",
  },
  {
    slug: "google-business-profile",
    href: "/services/google-business-profile",
    title: "Google Business Profile setup and optimisation",
    shortTitle: "Google Business Profile",
    summary: "Set up and tune your Google listing so you show up on Maps and in local searches.",
    group: "grow",
    icon: "map-pin",
  },
  {
    slug: "local-seo",
    href: "/services/local-seo",
    title: "Local SEO",
    shortTitle: "Local SEO",
    summary: "Show up when people nearby search for what you sell.",
    group: "grow",
    icon: "search",
  },
  {
    slug: "ai-search-visibility",
    href: "/services/ai-search-visibility",
    title: "AI search visibility",
    shortTitle: "AI search visibility",
    summary: "Get named when people ask ChatGPT, Gemini, Perplexity or Google's AI Overviews for a business like yours.",
    group: "grow",
    icon: "sparkles",
  },
  {
    slug: "business-automations",
    href: "/services/business-automations",
    title: "Business automations",
    shortTitle: "Business automations",
    summary: "Sort enquiries, draft replies for you to approve and send follow-ups, so routine office work runs itself.",
    group: "grow",
    icon: "workflow",
  },
];

export const serviceGroups: Record<ServiceGroup, { title: string; blurb: string }> = {
  build: { title: "Build and care", blurb: "A new website or a better version of the one you have, kept fast, safe and up to date." },
  grow: { title: "Grow and save time", blurb: "Get found by more local customers, and hand off routine office work." },
};

export const footerLinks = {
  company: [
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Free website audit", href: "/free-audit" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

/** The one real past project. Spelling confirmed by Corbin: Hansen's. */
export const hansens = {
  name: "Hansen’s Excavating",
  href: "/work/hansens-excavating",
  town: "Taber",
  // Confirmed by Corbin 2026-12-16.
  liveUrl: "https://www.hansenexcavating.ca/" as string,
};

/**
 * Where the towns in areaServed sit, for the service-area map (town centres, decimal degrees).
 * Public coordinates; keep in step with areaServed.
 */
export const townCoords: Record<string, { lat: number; lng: number }> = {
  Lethbridge: { lat: 49.694, lng: -112.833 },
  Coaldale: { lat: 49.722, lng: -112.618 },
  Taber: { lat: 49.786, lng: -112.15 },
  Raymond: { lat: 49.462, lng: -112.652 },
  Cardston: { lat: 49.199, lng: -113.302 },
  "Fort Macleod": { lat: 49.725, lng: -113.408 },
  "Pincher Creek": { lat: 49.487, lng: -113.95 },
  "Medicine Hat": { lat: 50.041, lng: -110.677 },
};
