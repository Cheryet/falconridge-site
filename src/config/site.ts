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
    "Falcon Ridge Media is a one-person web studio in Lethbridge, Alberta. Corbin designs, builds and looks after websites for local businesses, and helps them get found on Google and in AI search.",
  owner: "Corbin",
  locale: "en-CA",

  // NAP: confirmed by Corbin 2026-12-16 (launch details form). Must match the Google Business Profile.
  email: "hello@falconridgemedia.ca" as string,
  // Privacy requests and complaints (privacy page only). Confirmed by Corbin 2026-12-16.
  privacyEmail: "corbin@falconridgemedia.ca",
  phone: "587-220-4888" as string, // display format
  phoneHref: "+15872204888" as string, // tel: format
  address: {
    // Service-area business: no street address shown (Corbin, 2026-12-16).
    locality: "Lethbridge",
    region: "AB",
    regionName: "Alberta",
    country: "CA",
    postalCode: TBD as string,
    street: TBD as string,
  },
  serviceAreaText: "Serving Lethbridge and southern Alberta",
  // Signature detail: small mono location tags. City centre coordinates (public), not a street address.
  // Confirmed by Corbin 2026-12-16, with Picture Butte added.
  areaServed: [
    "Lethbridge",
    "Coaldale",
    "Taber",
    "Raymond",
    "Cardston",
    "Fort Macleod",
    "Pincher Creek",
    "Medicine Hat",
    "Picture Butte",
    "Southern Alberta",
  ],
  // Social / profile URLs for schema sameAs. [TBD] Add the Google Business Profile URL once it exists.
  sameAs: [] as string[],
  // Promise shown on Contact, the audit page and the closing call to action. Confirmed by Corbin 2026-12-16.
  responseTime: "within one business day",
  // How long a free audit takes to write up. Confirmed by Corbin 2026-12-16.
  auditTurnaround: "3 business days",
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  // Straight to the one case study until there are at least 3 projects (Corbin, 2026-12-17); /work still works.
  { label: "Work", href: "/work/hansens-excavating" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = { label: "Get a free website audit", href: "/free-audit" } as const;
/**
 * The second action beside the free audit. There is no booking calendar (Corbin, 2026-12-17: people reach out
 * through the contact form, email or phone), so it says what actually happens.
 */
export const secondaryCta: { label: string; href: string } = { label: "Ask a question", href: "/contact" };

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
    summary:
      "Turn an old, slow or hard-to-update site into one that works on phones and makes it easy to get in touch.",
    group: "build",
    icon: "refresh-cw",
  },
  {
    slug: "hosting-maintenance",
    href: "/services/hosting-maintenance",
    title: "Hosting and care plans",
    shortTitle: "Hosting and care",
    summary:
      "Fast hosting, updates, backups and small edits, so your site keeps working without you thinking about it.",
    group: "build",
    icon: "shield-check",
  },
  {
    slug: "google-business-profile",
    href: "/services/google-business-profile",
    title: "Google Business Profile setup and optimisation",
    shortTitle: "Google Business Profile",
    summary: "Set up and tune your Google listing so you’re easier to find on Maps and in local searches.",
    group: "grow",
    icon: "map-pin",
  },
  {
    slug: "local-seo",
    href: "/services/local-seo",
    title: "Local SEO",
    shortTitle: "Local SEO",
    summary: "Help people nearby find you when they search for what you sell.",
    group: "grow",
    icon: "search",
  },
  {
    slug: "ai-search-visibility",
    href: "/services/ai-search-visibility",
    title: "AI search visibility",
    shortTitle: "AI search visibility",
    summary:
      "Make your business easier for ChatGPT, Gemini, Perplexity and Google’s AI Overviews to find and describe.",
    group: "grow",
    icon: "sparkles",
  },
  {
    slug: "business-automations",
    href: "/services/business-automations",
    title: "Business automations",
    shortTitle: "Business automations",
    summary:
      "Sort enquiries, draft replies for you to approve and send follow-ups, so routine office work takes less of your week.",
    group: "grow",
    icon: "workflow",
  },
];

export const serviceGroups: Record<ServiceGroup, { title: string; blurb: string }> = {
  build: {
    title: "Build and care",
    blurb: "A new website or a better version of the one you have, kept fast, safe and up to date.",
  },
  grow: { title: "Grow and save time", blurb: "Get found by more local customers, and hand off routine office work." },
};

export const footerLinks = {
  company: [
    { label: "Work", href: "/work/hansens-excavating" },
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

/** The one real past project. Spelling confirmed by Corbin: Hansen’s. */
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
  "Picture Butte": { lat: 49.883, lng: -112.78 },
};
