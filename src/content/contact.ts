/**
 * Copy for /contact. Business details (email, phone, response time, service area)
 * come from src/config/site.ts, never from here.
 */
import { site } from "@/config/site";

export const contactMeta = {
  title: "Contact Falcon Ridge Media | Lethbridge web design",
  description:
    "Ask about a new website, a redesign, hosting, Google Business Profile, local SEO or AI search. Lethbridge studio, plain answers, no pressure.",
};

export const contactHero = {
  title: "Let’s talk about your website",
  lead: `Tell me what you need. I’m Corbin, I’ll build your site, and I reply ${site.responseTime}.`,
};

export const contactForm = {
  heading: "Send me a message",
  intro: "Your name, a way to reply and a line about what you need. That’s it.",
  submitLabel: "Send message",
  successTitle: "Thanks, your message is on its way",
  successBody: "I've got it. You'll hear back by email or phone",
};

/** The contact form's fields: one step (Corbin, 2026-12-17). */
export const contactFields = {
  nameLabel: "Your name",
  reachLegend: "Email or phone",
  reachHint: "Give me at least one so I can reply.",
  messageLabel: "What can I help with?",
  messageHint: "A sentence or two is plenty.",
  servicesLegend: "What it’s about",
  servicesHint: "Tick any that fit, or skip it.",
  planLabel: "Package you’re asking about",
  notSure: "Not sure yet",
  more: "More details (optional)",
  businessLabel: "Business name",
  websiteLabel: "Current website",
};

/** Arriving from a service page (/contact?service=…): tick that service, and optionally ask a more specific question. */
export const serviceEnquiries: Record<string, { service: string; hint?: string }> = {
  "business-automations": {
    service: "business-automations",
    hint: "Which job do you repeat every week? For example, answering the same enquiry emails. A sentence or two is plenty.",
  },
  "hosting-maintenance": { service: "hosting-maintenance", hint: "Tell me about your current site and where it is hosted, if you know." },
  // From /free-audit, for visitors with no website yet.
  "new-website": { service: "web-design", hint: "What does your business do, and who are your customers? A sentence or two is plenty." },
};

export const contactAside = {
  heading: "Other ways to reach me",
  emailLabel: "Email",
  phoneLabel: "Phone",
  areaHeading: "Where I work",
  responseHeading: "When you'll hear back",
};

export const contactNext = {
  heading: "What happens after you send it",
  steps: [
    {
      title: "I read it properly",
      body: "I read every message myself. No sales team, no auto-generated quote.",
    },
    {
      title: "You get a plain reply",
      body: "I answer your questions and tell you honestly whether I'm a good fit for what you need.",
    },
    {
      title: "A short call, if it helps",
      body: "If it makes sense, we set up a call or a coffee in Lethbridge to talk it through. No obligation.",
    },
  ],
};

export const contactCta = {
  title: "Not ready to talk yet?",
  lead: "Start with a free, plain-language review of your website and Google listing. It costs nothing and there's no obligation.",
};

/** The panel that replaces the form after a successful send. The steps are the same ones listed below the form. */
export const contactSuccess = {
  nextHeading: "What happens next",
  steps: contactNext.steps,
  link: { label: "Browse the services while you wait", href: "/services" },
};

/**
 * "Ask about <plan>" buttons on /pricing link to /contact?plan=<key>. The contact form reads the key, ticks the
 * matching service and starts the message, so the visitor doesn't have to say again which plan they meant.
 */
export const planEnquiries: Record<string, { name: string; service: string }> = {
  "starter-site": { name: "Starter site", service: "web-design" },
  "business-site": { name: "Business site", service: "web-design" },
  "grow-plan": { name: "Grow plan", service: "local-seo" },
  "care-plan": { name: "Care plan", service: "hosting-maintenance" },
  "one-automation": { name: "One automation", service: "business-automations" },
  "office-bundle": { name: "Office bundle", service: "business-automations" },
  "automation-care": { name: "Monthly care for automations", service: "business-automations" },
  "get-online": { name: "Get online bundle", service: "web-design" },
  "launch-and-grow": { name: "Launch and grow bundle", service: "web-design" },
};
