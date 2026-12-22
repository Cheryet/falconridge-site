/**
 * Copy for /free-audit, the landing page linked from local outreach emails.
 * It must make sense on its own to someone who has never seen the rest of the site.
 */
import type { FaqItem } from "@/lib/schema";

export const auditMeta = {
  title: "Free website audit for Lethbridge businesses",
  description:
    "Get a free, plain-language review of your website’s speed, how it works on phones, your Google listing and whether AI search can find you.",
};

export const auditHero = {
  title: "Get a free website audit",
  lead: "I’ll look at your website and Google listing like a customer would.",
  reassurance: ["Free", "No obligation", "No spam"],
};

export const auditForm = {
  heading: "Request your free audit",
  intro: "Three quick details. It takes under a minute.",
  submitLabel: "Request my free audit",
  successTitle: "Thanks, your audit request is in",
  successBody: "I’ll confirm I’ve got it by email",
  privacyNote:
    "I only use your email to send your review and answer your questions. No mailing list, and I never share it.",
};

export type AuditCheck = {
  icon: "gauge" | "smartphone" | "map-pin" | "message-square-text";
  title: string;
  body: string;
};

export const auditChecks: { heading: string; lead: string; items: AuditCheck[] } = {
  heading: "What I look at",
  lead: "Four things that decide whether a local customer finds you and picks up the phone.",
  items: [
    {
      icon: "gauge",
      title: "Speed",
      body: "How quickly your site loads on a normal phone connection. Slow sites lose people before they see your number.",
    },
    {
      icon: "smartphone",
      title: "Mobile",
      body: "Whether your site is easy to read and use on a phone: text size, buttons, menus, and how easy it is to call you.",
    },
    {
      icon: "map-pin",
      title: "Google listing",
      body: "Your Google Business Profile: hours, photos, categories, reviews, and whether you show up on Maps for what you sell.",
    },
    {
      icon: "message-square-text",
      title: "AI search",
      body: "Whether tools like ChatGPT, Gemini, Perplexity and Google’s AI Overviews know about your business and describe it correctly.",
    },
  ],
};

/** No website yet: nothing to audit, so they go to the contact form (Corbin, 2026-12-17). */
export const auditNoSite = {
  heading: "No website yet?",
  body: "Then there’s nothing to audit yet. Tell me a little about your business instead, and I’ll suggest where to start, usually a simple site and your Google listing.",
  formLine: "No website yet? ",
  link: { label: "Tell me about your business instead", href: "/contact?service=new-website" },
};

export const auditSteps = {
  heading: "How it works",
  items: [
    {
      title: "Send your details",
      body: "Your business name, your website address and your email.",
    },
    {
      title: "I review it myself",
      body: "I go through your site and listing by hand and check what Google and AI tools can read. No automated report.",
    },
    {
      title: "You get a short written review",
      body: "What’s working, what to fix first, and roughly the effort each fix takes. Yours to keep.",
    },
  ],
};

export const auditFaq: FaqItem[] = [
  {
    question: "Is the website audit really free?",
    answer:
      "Yes. There’s no charge and no obligation. If you’d like help fixing anything I find, we can talk about it, but that’s up to you.",
  },
  {
    question: "Do I need to give you any passwords or access?",
    answer:
      "No. I only look at what any customer can see: your public website, your Google listing and what search and AI tools say about you.",
  },
  {
    question: "Will you add me to a mailing list?",
    answer: "No. I use your email to send your review and reply to you. That’s it.",
  },
];

export const auditClosing = {
  heading: "Rather talk to someone first?",
  body: "Ask a question, or tell me about a project. I’m Corbin, based in Lethbridge, and I answer every message myself.",
  linkLabel: "Ask a question first",
};

/** The panel that replaces the form after a successful request: the "How it works" steps after the one just done. */
export const auditSuccess = {
  nextHeading: "What happens next",
  steps: auditSteps.items.slice(1),
  link: { label: "See what a website costs", href: "/pricing" },
};
