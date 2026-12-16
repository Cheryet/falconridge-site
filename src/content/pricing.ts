/**
 * Pricing page copy and package data.
 *
 * PRICES: "starting at" figures in CAD, without the $ sign, set by Corbin 2026-12-16. A price of TBD
 * renders as a visible [TBD] marker instead of a number.
 * Do not add Offer/price schema until real prices are set.
 */
import { primaryCta, secondaryCta } from "@/config/site";
import type { FaqItem } from "@/lib/schema";

export type Billing = "one-time" | "setup" | "monthly";

export type Plan = {
  id: string;
  name: string;
  /** Who the package suits, one or two sentences. */
  bestFor: string;
  /** "Starting at" price in CAD, without the $ sign. */
  price: string;
  billing: Billing;
  included: string[];
  /** `primary: true` marks the suggested plan: the filled button and the 2px ink frame. */
  cta: { label: string; href: string; primary?: boolean };
  /** Related service page for people who want more detail. */
  more: { label: string; href: string };
  /** A few words for the plan the studio points people to, shown as a strip on top of its card (set it only on the plan with `cta.primary`). */
  emphasis?: string;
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
    note: "Every price is a “starting at” figure in Canadian dollars, so you know the ballpark before we talk.",
    secondary: secondaryCta,
  },
  build: {
    id: "builds",
    title: "One-time website builds",
    lead: "You pay once for the build. The website, the domain and everything we write for you are yours.",
  },
  monthly: {
    id: "monthly-plans",
    title: "Monthly care and growth plans",
    lead: "Optional, after launch. Care looks after the site; Grow also helps more local customers find you.",
  },
  automations: {
    id: "automations",
    title: "Business automations",
    lead: "A one-time setup for each automation, and optional monthly care once it is running.",
    /** Shown under the lead. Same promise as the automations service FAQ. */
    note: "After the first call you get a timeline and a quote, including any ongoing cost, before any work starts.",
  },
  included: {
    title: "Included in every website",
    lead: "Whichever website package you choose, these come as standard.",
  },
  terms: {
    title: "Payment terms",
    lead: "How paying works, what changes cost and what happens if either of us stops.",
  },
  faq: {
    title: "Pricing questions",
    lead: "Straight answers about cost, ownership and what happens if you leave.",
  },
  cta: {
    title: "Not sure which package fits?",
    lead: "Start with a free website audit. You get a short, plain-language review of your site and Google listing, and a suggestion for which package makes sense. No obligation.",
  },
};

export const buildPlans: Plan[] = [
  {
    id: "starter",
    name: "Starter site",
    bestFor:
      "For a business that needs a clean, professional site up quickly: a new trade, a small shop, or anyone without a website yet.",
    price: "1,499",
    billing: "one-time",
    included: [
      "One to five pages",
      "Template-based design, set up with your logo, colours and photos",
      "The words written for you, ready for you to change anything you like",
      "Works well on phones, tablets and computers",
      "Contact form that sends enquiries to your inbox",
      "Google Business Profile setup",
      "Basic on-page SEO: page titles, descriptions and business details search engines can read",
    ],
    cta: { label: primaryCta.label, href: primaryCta.href, primary: true },
    more: { label: "More about website design", href: "/services/web-design" },
    emphasis: "Start here",
  },
  {
    id: "business",
    name: "Business site",
    bestFor:
      "For an established business that wants a site designed around it, with room for every service and a stronger start on Google.",
    price: "2,999",
    billing: "one-time",
    included: [
      "Up to ten pages",
      "Custom design, made for your business rather than adapted from a template",
      "Works well on phones, tablets and computers",
      "Contact form that sends enquiries to your inbox",
      "Google Business Profile setup",
      "Local SEO foundations: a page for each main service, local keywords and structured data",
      "Content written or edited so AI search tools can understand and quote it",
    ],
    cta: { label: "Ask about the Business site", href: "/contact?plan=business-site", primary: false },
    more: { label: "More about website design", href: "/services/web-design" },
  },
];

export const monthlyPlans: Plan[] = [
  {
    id: "care",
    name: "Care plan",
    bestFor: "For owners who want the website to keep working without having to think about it.",
    price: "79",
    billing: "monthly",
    included: [
      "Fast, secure hosting",
      "Software and security updates",
      "Backups on every change, kept for 30 days",
      "Small edits, like new photos, hours or prices, done within 2 business days",
      "A monthly check-in on how the site is doing",
    ],
    cta: { label: "Ask about the Care plan", href: "/contact?plan=care-plan", primary: false },
    more: { label: "More about hosting and care", href: "/services/hosting-maintenance" },
  },
  {
    id: "grow",
    name: "Grow plan",
    bestFor: "For businesses that want more calls from local search, not just a site that stays online.",
    price: "249",
    billing: "monthly",
    included: [
      "Everything in the Care plan",
      "Google Business Profile: we post updates and new photos, and reply to your reviews",
      "Local SEO: we tune your pages and listings so you show up for searches like “plumber Lethbridge”",
      "AI search visibility: we check how ChatGPT and Google’s AI answers describe you, and fix the gaps",
      "A short monthly report on calls, clicks and rankings, in plain language",
    ],
    cta: { label: primaryCta.label, href: primaryCta.href, primary: true },
    more: { label: "More about local SEO", href: "/services/local-seo" },
    emphasis: "Recommended",
  },
];

/** Automation prices: a one-time setup plus optional monthly care. Set by Corbin 2026-12-16. */
export const automationPlans: Plan[] = [
  {
    id: "one-automation",
    name: "One automation",
    bestFor: "For an owner with one repeat task that eats the week, like answering new email enquiries.",
    price: "499",
    billing: "setup",
    included: [
      "One automation, for example new email enquiries sorted, with draft replies waiting for your approval",
      "A look at your week, to pick the task that costs you the most time",
      "The steps written in plain words for you to check before we build",
      "Built on tools you already use: Gmail or Outlook, Google Sheets, your calendar",
      "Testing on past emails or jobs before it goes live",
      "Error alerts, an off switch and handover notes",
    ],
    cta: { label: "Ask about One automation", href: "/contact?plan=one-automation", primary: true },
    more: { label: "More about business automations", href: "/services/business-automations" },
    emphasis: "Start here",
  },
  {
    id: "office-bundle",
    name: "Office bundle",
    bestFor: "For a business with a few repeat jobs that feed each other, from the first enquiry to the final invoice.",
    price: "1,499",
    billing: "setup",
    included: [
      "A few connected automations, built and tested one at a time",
      "Choose from website form follow-up, quote requests into your calendar or job list, review requests after a job and invoice reminders",
      "Details go into your sheet, calendar or job list once, not typed twice",
      "Replies saved as drafts: nothing goes out in your name until you approve it",
      "Error alerts, an off switch and handover notes for each one",
    ],
    cta: { label: "Ask about the Office bundle", href: "/contact?plan=office-bundle", primary: false },
    more: { label: "More about business automations", href: "/services/business-automations" },
  },
  {
    id: "automation-care",
    name: "Monthly care for automations",
    bestFor: "Optional, after launch. For owners who want someone watching their automations and keeping them up to date.",
    price: "129",
    billing: "monthly",
    included: [
      "The automation tools it runs on, with no separate subscriptions for you to pay",
      "We watch for errors and get an alert if a step fails",
      "Fixes when something breaks, such as after a password change, and a note on what happened",
      "Small changes as your business changes, like new wording, hours or services",
      "Customer details stay in your own email, sheets and calendar",
      "Pause it or remove access at any time",
    ],
    cta: { label: "Ask about automation care", href: "/contact?plan=automation-care", primary: false },
    more: { label: "More about business automations", href: "/services/business-automations" },
  },
];

export type IncludedItem = { title: string; text: string };

export const includedEverywhere: IncludedItem[] = [
  {
    title: "You own it",
    text: "Once the build is paid for, the design, the code, the words and the photos are yours, and the domain is registered in your own name.",
  },
  {
    title: "Built for phones first",
    text: "Most of your customers will see your site on a phone, so that is where we start.",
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
    text: "You deal with Corbin directly, here in Lethbridge. No ticket queues or account managers.",
  },
];

/** Payment terms. A `value` of TBD renders as a visible [TBD] marker on the page. */
export type Term = { label: string; value: string; tbdNote?: string };

export const paymentTerms: Term[] = [
  { label: "Quote", value: "A written quote before any work starts. Always free, and valid for 30 days." },
  { label: "What you sign", value: "The quote and a short service agreement, which set out the scope, price, timeline and ownership." },
  { label: "Deposit to start a build", value: "50% when you sign. Refundable until design work starts; after that it covers the work done." },
  { label: "Balance on a build", value: "The rest at launch." },
  { label: "Revisions", value: "As many as you need within the agreed scope. Work beyond it is billed at $70 an hour." },
  { label: "If your content is delayed", value: "Your deposit holds your place for 3 months." },
  { label: "Monthly plans", value: "Billed from your launch date, with a 3-month minimum, then month to month." },
  { label: "Cancelling or changing a plan", value: "After the first 3 months, with 30 days’ notice. Moving from Grow to Care takes 30 days’ notice at any time." },
  { label: "Hourly work", value: "$70 an hour, for anything beyond a plan or the agreed scope." },
  { label: "How you can pay", value: "By card, online through Stripe. No card fees are added." },
  { label: "Taxes", value: "No GST is added to the listed prices." },
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "Who owns my website and domain?",
    answer:
      "You do, once the build is paid for: the design, the code, the words and the photos. You register the domain in your own name, so it never depends on us. We may show your site in our portfolio unless you would rather we did not.",
  },
  {
    question: "Is there a minimum term?",
    answer:
      "Monthly plans have a 3-month minimum, then run month to month: cancel any time after that with 30 days’ notice. A build has no ongoing commitment, and your domain and content stay yours whatever you decide.",
  },
  {
    question: "Do I have to sign up for a monthly plan?",
    answer:
      "No. Monthly plans are optional. Your site does need hosting somewhere to stay online, and the Care plan is the simplest way to cover that, but you can choose to host it elsewhere.",
  },
  {
    question: "Why do you show “starting at” prices?",
    answer:
      "Most small business sites fit one of these packages, so a starting price gives you an honest idea of cost before we talk. If your project needs more, such as extra pages or online booking, you get a custom quote before any work starts.",
  },
  {
    question: "Are there any other costs I should know about?",
    answer:
      "Your domain: you register it in your own name, usually about $20 CAD a year depending on the name, and we help set it up. Some businesses also choose paid tools, such as online booking or stock photos. We point out any outside costs before you commit.",
  },
  {
    question: "Can I start with a Starter site and move up later?",
    answer:
      "Usually, yes. Many businesses start small and add pages or custom design as they grow. Talk to us and we will quote what it would take.",
  },
  {
    question: "How are business automations priced?",
    answer:
      "Each automation is quoted on its own, based on the steps and tools involved. After the first call you get a timeline and a quote, including any ongoing cost such as optional monthly care, before any work starts.",
  },
  {
    question: "How do I know which package is right for me?",
    answer:
      "Request a free website audit. We will look at your current site, or your Google listing if you do not have a site yet, and suggest the package that fits. There is no obligation.",
  },
];
