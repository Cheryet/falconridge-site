/**
 * Pricing page copy and package data.
 *
 * PRICES: "starting at" figures in CAD, without the $ sign, set by Corbin 2026-12-16. A price of TBD
 * renders as a visible [TBD] marker instead of a number.
 * Do not add Offer/price schema until real prices are set.
 */
import { secondaryCta, TBD } from "@/config/site";
import type { FaqItem } from "@/lib/schema";

export type Billing = "one-time" | "setup" | "monthly";

export type Plan = {
  id: string;
  name: string;
  /** One line on what the customer gets, set larger under the name. */
  promise?: string;
  /** Who the package suits: one short "Best for…" line, no full stop. */
  bestFor: string;
  /** Automation cards (WEBSITE-UPDATE.md, 2026-12-22): the heading, with `name` as the small label above it. */
  heading?: string;
  /** A flat price, not a "starting at" figure: the "Starting at" label is left out. */
  flat?: boolean;
  /** Added after the billing label, e.g. "one flat price for up to three automations". */
  billingNote?: string;
  /** Set right beside the price, at reading size, e.g. "Required for the first 3 months". */
  priceNote?: string;
  /** Shown above the name on the suggested plan: why it is suggested. */
  suggested?: string;
  /** A short line under the button (Grow: what it costs against one job). */
  note?: string;
  /** "Starting at" price in CAD, without the $ sign. */
  price: string;
  billing: Billing;
  /** What this plan gives that the other doesn’t, first in the dropdown. */
  included: string[];
  /** What it shares with the other plan in its group, listed after its own items under `sharedLabel`. */
  shared?: string[];
  sharedLabel?: string;
  /** `primary: true` marks the suggested plan: the filled button and the 2px ink frame. */
  cta: { label: string; href: string; primary?: boolean };
  /** Related service page for people who want more detail. */
  more: { label: string; href: string };
};

/** A build and a monthly plan sold together (pricing mockup, 2026-12-17). The bundle price is Corbin’s call. */
export type Bundle = {
  id: string;
  name: string;
  promise: string;
  parts: string[];
  /** The two "starting at" prices added up, from the plans themselves. */
  separately: number;
  price: string;
  cta: { label: string; href: string; primary?: boolean };
};

export const billingLabel: Record<Billing, string> = {
  "one-time": "CAD, one-time",
  setup: "CAD, one-time setup",
  monthly: "CAD/month",
};

export const pricingPage = {
  title: "Pricing for Lethbridge businesses",
  description:
    "Pricing for Lethbridge and southern Alberta businesses: one-time website builds, monthly care plans and business automations. You own your domain.",
  hero: {
    title: "Pricing for local businesses",
    lead: "Website builds, monthly care and office automations, all on one page.",
    /** Shown under the builds head block, beside the first prices. */
    note: "Every price is a “starting at” figure in Canadian dollars, so you know the ballpark before we talk. The exception is automation care, a flat $149 a month.",
    secondary: secondaryCta,
  },
  build: {
    id: "builds",
    title: "One-time website builds",
    lead: "You pay once for the build. The website, the domain and everything I write for you are yours.",
  },
  monthly: {
    id: "monthly-plans",
    title: "Monthly care and growth plans",
    lead: "Optional, after launch. Care looks after the site; Grow also helps more local customers find you.",
  },
  automations: {
    id: "automations",
    title: "Business automations",
    /** Set in bold before the lead. */
    leadQuestion: "What’s one lost job worth to you?",
    lead: "If one saved job leaves you $1,000, a single automation has paid for its setup. After that, it keeps working on every quote, message and finished job. If the numbers don’t add up for your business, I’ll tell you.",
    /** Shown under the lead. Same promise as the automations service FAQ. */
    note: "After the first call you get a timeline and a quote, including monthly care, before any work starts.",
  },
  included: {
    title: "Included in every website",
    lead: "Whichever website package you choose, these come as standard.",
  },
  terms: {
    title: "Payment terms",
    lead: "How paying works, what changes cost and what happens if either of us stops.",
    /** Every fee from the terms below, shown before the table opens. Keep in step with paymentTerms. */
    fees: "50% deposit to start a build, the rest when you approve the finished site, before it goes live. $70 an hour beyond a plan or the agreed scope. $99 to move your site to another host, or an automation to your own accounts. No card fees.",
  },
  faq: {
    title: "Pricing questions",
    lead: "Straight answers about cost, ownership and what happens if you leave.",
  },
  cta: {
    title: "Not sure which package fits?",
    lead: "Start with a free website audit. You get a short, plain-language review of your site and Google listing, and a suggestion for which package makes sense.",
  },
};

/**
 * What a pair of plans has in common, and where they differ. One source for both views:
 * Each card’s "What you get" dropdown lists its own cells first (`rows`), then the `shared` items under their own label.
 * A row cell is the full line as it should read in that list; null means the plan doesn’t include it.
 */
export type CompareRow = { label: string; cells: (string | null)[] };
export type Comparison = { shared: string[]; rows: CompareRow[] };

/** Starter (cells[0]) and Business (cells[1]). Corbin, 2026-12-17: every site is custom-coded, and both include the
 * words. Corbin, 2026-12-22: every site is designed from scratch, Starter included, so design is shared, not a row;
 * Business steps up on pages, a page per service, local SEO and AI search. Written as what the customer gets (Corbin, 2026-12-17 pricing mockup). */
export const buildCompare: Comparison = {
  shared: [
    "Designed from scratch for your business, with your logo, colours and photos",
    "Custom-coded, so it loads fast and has no plugins to break",
    "The words written for you, ready for you to change anything you like",
    "Looks right on phones, tablets and computers",
    "A contact form that sends enquiries straight to your inbox",
    "Your Google Business Profile set up",
  ],
  rows: [
    {
      label: "Pages",
      cells: [
        "Up to five pages: who you are, what you do and how to reach you",
        "Up to ten pages, with a page for each service, so each one can show up in Google on its own",
      ],
    },
    {
      label: "Search",
      cells: [
        "Google shows your business name, description and details the way you want",
        "Set up for local search, so you can show up when people nearby search for what you do",
      ],
    },
    {
      label: "AI search",
      cells: [
        null,
        "Written so ChatGPT and Google’s AI answers can understand your business and describe it correctly",
      ],
    },
  ],
};

/** Care (cells[0]) and Grow (cells[1]). Corbin, 2026-12-17: GBP setup is part of Care and Grow; analytics only on Grow. */
export const monthlyCompare: Comparison = {
  shared: [
    "Fast, secure hosting",
    "Software and security updates",
    "Backups on every change, kept for 30 days",
    "If your site goes down I know, and respond within 24 hours, any day of the week",
    "Small edits, like new photos, hours or prices, done within 2 business days (up to 2 hours a month)",
  ],
  rows: [
    {
      label: "Google Business Profile",
      cells: [
        "Your Google Business Profile set up properly",
        "Your Google profile kept active: new posts and photos, and replies to your reviews",
      ],
    },
    {
      label: "Each month",
      cells: [
        "A monthly check-in on how the site is doing",
        "Each month, a plain-language report on the calls and clicks your site brought in",
      ],
    },
    {
      label: "Local SEO",
      cells: [null, "Work on your rankings every month, so more people searching nearby find you before a competitor"],
    },
    {
      label: "AI search",
      cells: [null, "I check what ChatGPT and Google’s AI say about you, and fix what is wrong or missing"],
    },
    { label: "Analytics", cells: [null, "Visitor numbers for your site, private and with no cookie banner"] },
  ],
};

/** A plan’s own items (the rows), for the top of its dropdown; the shared items follow under their own label. */
const own = (c: Comparison, i: number) =>
  c.rows.map((r) => r.cells[i]).filter((x): x is string => x !== null && x !== TBD);

export const buildPlans: Plan[] = [
  {
    id: "starter",
    name: "Starter site",
    promise: "A simple site that works",
    bestFor: "Best for new businesses, small shops and anyone without a website yet",
    price: "1,499",
    billing: "one-time",
    included: own(buildCompare, 0),
    shared: buildCompare.shared,
    sharedLabel: "Also in every website",
    cta: { label: "Ask about the Starter site", href: "/contact?plan=starter-site", primary: false },
    more: { label: "More about website design", href: "/services/web-design" },
  },
  {
    id: "business",
    name: "Business site",
    promise: "A site that brings in work",
    suggested: "Suggested if you offer more than one service",
    bestFor: "Best for established businesses with several services to show",
    price: "2,999",
    billing: "one-time",
    included: own(buildCompare, 1),
    shared: buildCompare.shared,
    sharedLabel: "Also in every website",
    cta: { label: "Ask about the Business site", href: "/contact?plan=business-site", primary: true },
    more: { label: "More about website design", href: "/services/web-design" },
  },
];

export const monthlyPlans: Plan[] = [
  {
    id: "care",
    name: "Care plan",
    promise: "Your site looked after",
    bestFor: "Best for keeping a finished site running without thinking about it",
    price: "79",
    billing: "monthly",
    included: own(monthlyCompare, 0),
    shared: monthlyCompare.shared,
    sharedLabel: "Also in both monthly plans",
    cta: { label: "Ask about the Care plan", href: "/contact?plan=care-plan", primary: false },
    more: { label: "More about hosting and care", href: "/services/hosting-maintenance" },
  },
  {
    id: "grow",
    name: "Grow plan",
    promise: "More local customers, every month",
    suggested: "Suggested if you want more calls, not just a working site",
    bestFor: "Best for businesses that want to show up more in local search",
    note: "Compare it with what one job is worth to you. If Grow brings in one extra job a month, it can pay for itself.",
    price: "249",
    billing: "monthly",
    included: own(monthlyCompare, 1),
    shared: monthlyCompare.shared,
    sharedLabel: "Also in both monthly plans",
    cta: { label: "Ask about the Grow plan", href: "/contact?plan=grow-plan", primary: true },
    more: { label: "More about local SEO", href: "/services/local-seo" },
  },
];

/** Short reassurance lines, from the FAQ answers Corbin gave (2026-12-16). `buildReassurance` sits under the website
 * packages, `monthlyReassurance` under the monthly plans (leaving is about the plans, not the one-time build). */
export const monthlyReassurance: { title: string; text: string }[] = [
  {
    title: "Leaving is simple",
    text: "After the first 3 months, give 30 days’ notice. You get your files within 7 days, or I move the site for $99.",
  },
];

export const buildReassurance: { title: string; text: string }[] = [
  {
    title: "You own it",
    text: "Once the build is paid, the site, the words and the photos are yours, and the domain is in your name.",
  },
];

/** Automation prices: a one-time setup plus monthly care, required for the first 3 months. Set by Corbin 2026-12-16;
 * prices, care limits and wording updated 2026-12-22 (WEBSITE-UPDATE.md). */
export const automationPlans: Plan[] = [
  {
    id: "one-automation",
    name: "One automation",
    heading: "Stop losing work in one place",
    bestFor:
      "Pick the gap that costs you the most: quotes nobody followed up, messages that waited too long, or happy customers who never left a review. I fix that one.",
    price: "999",
    billing: "setup",
    included: [
      "One automation, for example new email enquiries sorted, with draft replies waiting for your approval",
      "A look at your week, to pick the task that costs you the most time",
      "The steps written in plain words for you to check before I build",
      "Built on tools you already use: Gmail or Outlook, Google Sheets, your calendar",
      "Testing on past emails or jobs before it goes live",
      "Error alerts, an off switch and handover notes",
    ],
    cta: { label: "Ask about one automation", href: "/contact?plan=one-automation", primary: true },
    more: { label: "More about business automations", href: "/services/business-automations" },
  },
  {
    id: "office-bundle",
    name: "Office set",
    heading: "Look after every customer, start to finish",
    bestFor:
      "New enquiries get a quick answer, quotes get followed up, and finished jobs lead to review requests. $498 less than buying the three separately.",
    price: "2,499",
    billing: "setup",
    included: [
      "Three connected automations, built and tested one at a time",
      "Usually enquiry replies, quote follow-up and review requests. You can swap one for website form follow-up, quote requests into your calendar or invoice reminders",
      "Details go into your sheet, calendar or job list once, not typed twice",
      "You approve every personal reply before it goes out. Follow-ups and review requests send on their own, in wording you approved",
      "Error alerts, an off switch and handover notes for each one",
    ],
    cta: { label: "Ask about the Office set", href: "/contact?plan=office-bundle", primary: false },
    more: { label: "More about business automations", href: "/services/business-automations" },
  },
  {
    id: "automation-care",
    name: "Monthly care for automations",
    heading: "It keeps working, and you don’t have to think about it",
    bestFor:
      "One flat price for up to three automations. It covers the tools they run on. I watch them, and if something breaks, I fix it.",
    price: "149",
    billing: "monthly",
    flat: true,
    billingNote: "one flat price for up to three automations",
    priceNote: "Required for the first 3 months",
    included: [
      "The automation tools it runs on, with no separate subscriptions for you to pay",
      "I watch for errors and get an alert if a step fails",
      "Fixes when something breaks, such as after a password change, and a note on what happened",
      "Your records stay in your own email, sheets and calendar",
      "Pause it or remove access at any time",
      "Up to 500 texts and one small change a month. Extra changes are billed at an hourly rate",
      "A fourth automation gets its own quote",
      "Required for the first 3 months, $447 in total. Then keep care or run it yourself",
    ],
    cta: { label: "Ask about automation care", href: "/contact?plan=automation-care", primary: false },
    more: { label: "More about business automations", href: "/services/business-automations" },
  },
];

/** Shown right under the care plan on /pricing and near the price note on /services/business-automations. Corbin asked
 * for this choice to be clear (2026-12-22): don't shorten or hide it. */
export const automationCareChoice = {
  title: "After the first 3 months, you choose",
  items: [
    {
      title: "Keep care, $149 a month.",
      text: "I keep running it, watching it and fixing it. Stop any time with 30 days’ notice.",
    },
    {
      title: "Run it yourself, $99 once.",
      text: "I move it to accounts in your name. You pay for the tools directly, roughly $50 to $70 a month. If something breaks, I can fix it at an hourly rate.",
    },
  ],
};

const priceOf = (plans: Plan[], id: string) => Number(plans.find((p) => p.id === id)!.price.replace(/,/g, ""));

/** Bundles (pricing mockup, 2026-12-17): a build and the first 3 months of a plan (the plans' minimum term); Launch
 * and grow adds one automation. Prices from Corbin (2026-12-17); "bought separately" adds up the real starting prices. */
export const bundles: Bundle[] = [
  {
    id: "get-online",
    name: "Get online",
    promise: "Online properly, and looked after from day one",
    parts: [
      "The Starter site: up to five pages, set up with your logo, colours and photos",
      "The Care plan for your first 3 months: hosting, updates, backups and small edits",
      "After that, carry on with Care or Grow, or leave with 30 days’ notice",
    ],
    separately: priceOf(buildPlans, "starter") + 3 * priceOf(monthlyPlans, "care"),
    price: "1,549",
    cta: { label: "Ask about Get online", href: "/contact?plan=get-online", primary: false },
  },
  {
    id: "launch-and-grow",
    name: "Launch and grow",
    promise: "A site that brings in work, and someone making sure it does",
    parts: [
      "The Business site: a page for each service, designed around your business",
      "The Grow plan for your first 3 months: rankings, your Google profile and a monthly report",
      "One business automation, for example new enquiries sorted with draft replies for you to approve, with its running costs covered for 3 months",
      "After that, keep the plans you want, or leave with 30 days’ notice. Care for the automation is $149 a month, or I move it to your own accounts for a flat $99",
    ],
    separately:
      priceOf(buildPlans, "business") + 3 * priceOf(monthlyPlans, "grow") + priceOf(automationPlans, "one-automation"),
    price: "4,299",
    cta: { label: "Ask about Launch and grow", href: "/contact?plan=launch-and-grow", primary: true },
  },
];

export const bundlesSection = {
  id: "bundles",
  title: "A site and a plan together",
  lead: "Start your website and a monthly plan at the same time, for less than buying them separately.",
};

export type IncludedItem = { title: string; text: string };

export const includedEverywhere: IncludedItem[] = [
  {
    title: "Built for phones first",
    text: "Most of your customers will see your site on a phone, so that is where I start.",
  },
  {
    title: "Fast loading",
    text: "Pages built to load quickly, even on a slow mobile connection.",
  },
  {
    title: "Accessible",
    text: "Readable colours, clear headings and keyboard-friendly pages, so more people can use your site.",
  },
  {
    title: "Search-ready basics",
    text: "Page titles, descriptions and structured data (labels that tell Google and AI tools what your business is).",
  },
  {
    title: "A local person to talk to",
    text: "You deal with me directly, here in Lethbridge. No ticket queues or account managers.",
  },
];

/** Payment terms. A `value` of TBD renders as a visible [TBD] marker on the page. */
export type Term = { label: string; value: string; tbdNote?: string };

export const paymentTerms: Term[] = [
  { label: "Quote", value: "A written quote before any work starts. Always free, and valid for 30 days." },
  {
    label: "What you sign",
    value: "The quote and a short service agreement, which set out the scope, price, timeline and ownership.",
  },
  {
    label: "Deposit to start a build",
    value: "50% when you sign. Refundable until design work starts; after that it covers the work done.",
  },
  {
    label: "Balance on a build",
    value:
      "The rest when you approve the finished site, before it goes live. Nothing goes live until it’s paid, and automations work the same way.",
  },
  {
    label: "Revisions",
    value: "As many as you need within the agreed scope. Work beyond it is billed at $70 an hour.",
  },
  { label: "If your content is delayed", value: "Your deposit holds your place for 3 months." },
  { label: "Monthly plans", value: "Billed from your launch date, with a 3-month minimum, then month to month." },
  {
    label: "Cancelling or changing a plan",
    value:
      "After the first 3 months, with 30 days’ notice. Moving from Grow to Care takes 30 days’ notice at any time.",
  },
  { label: "Hourly work", value: "$70 an hour, for anything beyond a plan or the agreed scope." },
  { label: "How you can pay", value: "By card or Apple Pay, online through Stripe. No card fees are added." },
  { label: "Moving to another host", value: "A flat $99 if you leave a plan and want me to move your site for you." },
  {
    label: "Moving an automation to your own accounts",
    value: "A flat $99, any time after the first 3 months of care. You then pay for the tools it uses directly.",
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "Who owns my website and domain?",
    answer:
      "You do, once the build is paid for: the design, the code, the words and the photos. You register the domain in your own name, so it never depends on me. I may show your site in my portfolio unless you would rather I did not.",
  },
  {
    question: "Is there a minimum term?",
    answer:
      "Monthly plans have a 3-month minimum, then run month to month: cancel any time after that with 30 days’ notice. A build has no ongoing commitment, and your domain and content stay yours whatever you decide.",
  },
  {
    question: "Do I have to sign up for a monthly plan?",
    answer:
      "No. Monthly plans are optional. Your site does need hosting somewhere to stay online, and the Care plan is the simplest way to cover that, but you can choose to host it elsewhere. Automations are the exception. They run on my accounts at first, so they need care for the first 3 months, at $149 a month. After that, you keep care or run them yourself.",
  },
  {
    question: "Why do you show “starting at” prices?",
    answer:
      "Most small business sites fit one of these packages, so a starting price gives you an honest idea of cost before we talk. If your project needs more, such as extra pages or online booking, you get a custom quote before any work starts.",
  },
  {
    question: "Are there any other costs I should know about?",
    answer:
      "Your domain: you register it in your own name, usually about $20 CAD a year depending on the name, and I help set it up. Some businesses also choose paid tools, such as online booking or stock photos. I point out any outside costs before you commit.",
  },
  {
    question: "Can I start with a Starter site and move up later?",
    answer:
      "Usually, yes. Many businesses start small and move up as they grow, adding a page for each service and local SEO. Ask me and I’ll quote what it would take.",
  },
  {
    question: "How are business automations priced?",
    answer:
      "Each automation is quoted on its own, based on the steps and tools involved. After the first call you get a timeline and a quote, including monthly care, before any work starts.",
  },
  {
    question: "Why does one automation cost $999?",
    answer:
      "Because it’s built around how you work, tested on your real jobs and set up in your own words, and then it keeps going. It follows up on the quotes you’d forget and answers the messages you’d get to on Sunday night. If a typical job leaves you $1,000 or more, saving one covers the setup. If your jobs are smaller than that, ask me first, and I’ll tell you honestly whether it’s worth it.",
  },
  {
    question: "How do I know which package is right for me?",
    answer:
      "Request a free website audit. I’ll look at your current site, or your Google listing if you do not have a site yet, and suggest the package that fits. There is no obligation.",
  },
];
