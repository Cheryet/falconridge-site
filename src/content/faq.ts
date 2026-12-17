/**
 * FAQ page copy, grouped by topic. Other pages (Home teaser, Pricing, service pages)
 * can reuse single items via `faqById()` and pass `toSchemaItems()` output to `faqPage()`.
 *
 * Answers are lists of parts so undecided facts can show a visible <Tbd> marker on the page
 * while the FAQPage schema text simply leaves them out:
 *   - string: plain text (in UI and schema)
 *   - { label, href }: an inline link (label goes into schema as plain text)
 *   - { tbd, lead? }: an open decision. UI shows "lead [TBD: tbd]"; schema drops the whole part.
 * Write answers so they still read as complete sentences with every TBD part removed.
 */
import { site, services } from "@/config/site";
import type { FaqItem } from "@/lib/schema";

export type FaqLink = { label: string; href: string };
export type FaqTbd = { tbd: string; lead?: string };
export type FaqPart = string | FaqLink | FaqTbd;

export type FaqEntry = {
  /** Stable anchor id, e.g. /faq#cost. */
  id: string;
  question: string;
  /** First sentence must answer the question directly. */
  answer: FaqPart[];
};

export type FaqGroup = {
  id: string;
  title: string;
  blurb: string;
  items: FaqEntry[];
};

export const isTbdPart = (p: FaqPart): p is FaqTbd => typeof p === "object" && "tbd" in p;
export const isLinkPart = (p: FaqPart): p is FaqLink => typeof p === "object" && "href" in p;

const href = (slug: string) => services.find((s) => s.slug === slug)?.href ?? "/services";

// Towns for prose: everything in areaServed except the region label itself.
const towns = site.areaServed.filter((a) => a !== "Southern Alberta");
const townList = `${towns.slice(1, -1).join(", ")} and ${towns[towns.length - 1]}`;

/** The /faq page hero. */
export const faqHero = {
  title: "Questions about getting a website",
  lead: "Straight answers on cost, timing, ownership and hosting. Missing yours? Just ask.",
};

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    blurb: "Whether you need a new site, how long it takes and what I need from you.",
    items: [
      {
        id: "new-or-fix",
        question: "Do I need a new website, or can my current one be fixed?",
        answer: [
          "Often a fix is enough, and I’ll tell you if it is. ",
          "If your site is slow, hard to use on a phone or hard to update, a redesign may make more sense. ",
          "The ",
          { label: "free website audit", href: "/free-audit" },
          " looks at your current site and tells you plainly which way I would go and why.",
        ],
      },
      {
        id: "timeline",
        question: "How long does a website take?",
        answer: [
          "It depends mostly on the size of the site and how quickly I get your content. ",
          "A small site with a few pages is quicker than a larger custom one. ",
          "We agree on a timeline in writing before work starts, so you know when to expect it. ",
          "Typically 2 to 3 weeks for a Starter site, 2 to 4 weeks for a redesign and 4 to 6 weeks for a Business site. The clock starts once I have your content, and I can usually start within a week of a signed quote.",
        ],
      },
      {
        id: "what-to-provide",
        question: "What do I need to provide?",
        answer: [
          "Mostly the things only you know: what you do, where you work, your hours and how people should reach you. ",
          "Photos of your work, your logo if you have one, and access to your domain and current site if you have them also help. ",
          "Rough notes are fine to start with.",
        ],
      },
      {
        id: "service-area",
        question: "Do you work with businesses outside Lethbridge?",
        answer: [
          `Yes. I’m based in Lethbridge and work with businesses across southern Alberta, including ${townList}. `,
          "Further away is fine too. Most of the work happens online, so I take on clients anywhere.",
        ],
      },
    ],
  },
  {
    id: "cost-and-payment",
    title: "Cost, contracts and payment",
    blurb: "What a website costs, what you sign and how you pay.",
    items: [
      {
        id: "cost",
        question: "How much does a website cost?",
        answer: [
          "It depends on how many pages you need and how much of the design is custom, and you get a clear price in writing before any work starts. ",
          "Building the site is a one-time fee, and ongoing hosting and care is a monthly fee. ",
          "Prices are in Canadian dollars and listed on the ",
          { label: "pricing page", href: "/pricing" },
          ". A Starter site starts at $1,499 and a Business site at $2,999, and care plans start at $79 a month.",
        ],
      },
      {
        id: "contract",
        question: "Do I have to sign a long contract?",
        answer: [
          "No. A website build needs a signed quote and a short service agreement, which put what is included, the price, the timeline and who owns what in writing. ",
          "Monthly plans have a 3-month minimum, then run month to month: cancel any time after that with 30 days’ notice.",
        ],
      },
      {
        id: "payment",
        question: "How does payment work?",
        answer: [
          "The payment terms are set out in your quote, so there are no surprises. ",
          "For a build, 50% is due when you sign the quote and the rest at launch. Monthly plans are billed from your launch date. You pay by card online through Stripe, with no card fees added.",
        ],
      },
    ],
  },
  {
    id: "ownership-and-care",
    title: "Ownership, hosting and changes",
    blurb: "Who owns what, where your site lives and what happens after launch.",
    items: [
      {
        id: "ownership",
        question: "Who owns the website?",
        answer: [
          "You do, once the build is paid for: the design, the code, your words, photos and logo. ",
          "You register the domain in your own name, so it never depends on me. I may show your site in my portfolio unless you would rather I did not.",
        ],
      },
      {
        id: "hosting",
        question: "Do you host the website?",
        answer: [
          "Yes. My ",
          { label: "hosting and care plans", href: href("hosting-maintenance") },
          " include fast hosting, updates, backups and small edits, so your site keeps working without you having to think about it. ",
          "The Care plan starts at $79 a month. Sites are hosted on Vercel, a US company with servers around the world. A plan is optional: I can hand the site over for you to host yourself.",
        ],
      },
      {
        id: "changes-after-launch",
        question: "Can I make changes after the site goes live?",
        answer: [
          "Yes. Every site is custom-coded, so changes go through me rather than an editor you log in to. ",
          "Small edits, like new photos, hours or a price change, are part of a care plan: email me and they are done within 2 business days. ",
          "A care plan covers up to 2 hours of edits a month, and unused hours do not carry over. Time beyond that, or without a plan, is $70 an hour. Bigger changes, like a new page, are quoted first.",
        ],
      },
      {
        id: "leaving",
        question: "What happens if I want to leave?",
        answer: [
          "You can leave any time after a monthly plan’s first 3 months, with 30 days’ notice. ",
          "When the notice ends, the site comes off my hosting. Your domain is already in your name, and within 7 days of your last paid month I hand over all site files and any accounts I set up for you. ",
          "I can move the site to a new host for a flat $99, and you can still hire me by the hour afterwards.",
        ],
      },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    blurb: "Support, timelines, what happens if plans change, and how I handle your data.",
    items: [
      {
        id: "support-hours",
        question: "How do I get help, and how fast?",
        answer: [
          "Email me. Support runs during business hours, Monday to Friday. ",
          "Small edits are done within 2 business days. If your site goes down, outages are covered any day of the week, and I respond within 24 hours.",
        ],
      },
      {
        id: "after-launch-fixes",
        question: "What if something is wrong after launch?",
        answer: [
          "Bugs found in the first 30 days after launch are fixed free. After that, fixes are part of a care plan, or $70 an hour without one.",
        ],
      },
      {
        id: "one-person",
        question: "You're one person. What if you're away?",
        answer: [
          "Falcon Ridge Media is me, Corbin, and I keep in touch with clients about any time away. Sites keep running on their own while I'm away. ",
          "If Falcon Ridge Media ever closes, every client gets 60 days’ notice and all their site files, logins and domain access.",
        ],
      },
      {
        id: "delays",
        question: "What if a project runs late?",
        answer: [
          "If the delay is on my side, I tell you before the date slips and we agree a new one. ",
          "If your content is delayed, your deposit holds your place for 3 months.",
        ],
      },
      {
        id: "cancel-build",
        question: "Can I stop a build part-way?",
        answer: [
          "Yes. Your 50% deposit is refunded in full if you stop before design work starts. After that, the deposit covers the work done, including if the design is not right for you.",
        ],
      },
      {
        id: "client-data",
        question: "What happens to my customers' details?",
        answer: [
          "Messages from your site’s contact form go through my email service straight to your inbox, and are not stored anywhere else. ",
          "Every build includes a privacy policy for your site. Sites have no analytics or tracking, unless you are on the Grow plan, which adds privacy-friendly, cookieless analytics for your monthly report.",
        ],
      },
      {
        id: "access",
        question: "What access do you need, and what happens to it when I leave?",
        answer: [
          "Only what a job needs, like manager access to your Google Business Profile. When you leave, I remove my access and confirm it in writing, and backups and copies of your site are deleted within 90 days.",
        ],
      },
    ],
  },
  {
    id: "getting-found",
    title: "Google and AI search",
    blurb: "What I can and cannot promise about being found online.",
    items: [
      {
        id: "rank-first",
        question: "Will this get me to #1 on Google?",
        answer: [
          "No one can honestly promise that, and I won’t. ",
          "Google decides rankings, and they change over time. ",
          "What I can do is give you a fast, clear site, a well set-up ",
          { label: "Google Business Profile", href: href("google-business-profile") },
          " and solid ",
          { label: "local SEO", href: href("local-seo") },
          ", which are the things that help local businesses show up when people nearby search.",
        ],
      },
      {
        id: "ai-search",
        question: "What is AI search visibility?",
        answer: [
          "It means your business shows up when people ask AI tools like ChatGPT, Gemini, Perplexity or Google's AI Overviews for a business like yours. ",
          "These tools read websites and business listings to build their answers. ",
          "I make sure yours are clear, accurate and easy for them to understand and quote. ",
          "Read more about ",
          { label: "AI search visibility", href: href("ai-search-visibility") },
          ".",
        ],
      },
    ],
  },
];

export const allFaqs: FaqEntry[] = faqGroups.flatMap((g) => g.items);

export const faqById = (id: string): FaqEntry | undefined => allFaqs.find((f) => f.id === id);

/** Plain answer text for schema: links become their label, TBD parts are left out. */
export function answerText(parts: FaqPart[]): string {
  return parts
    .filter((p) => !isTbdPart(p))
    .map((p) => (typeof p === "string" ? p : isLinkPart(p) ? p.label : ""))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/** Convert entries to the shape `faqPage()` in lib/schema.ts expects. */
export const toSchemaItems = (entries: FaqEntry[]): FaqItem[] =>
  entries.map((e) => ({ question: e.question, answer: answerText(e.answer) }));
