/**
 * Copy for /contact. Business details (email, phone, booking link, response time, service area)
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
  lead: `Tell us what you need. Corbin, who will build your site, replies ${site.responseTime}.`,
};

export const contactForm = {
  heading: "Send us a message",
  intro: "Two quick steps. All we need is your name and a way to reply.",
  submitLabel: "Send message",
  successTitle: "Thanks, your message is on its way",
  successBody: "We've got it. You'll hear back by email",
};

/** The two steps of the contact form. With JavaScript off, both show at once as one form. */
export const contactSteps = {
  need: {
    heading: "What do you need?",
    hint: "Tap any that fit. Not sure? Skip it.",
    notSure: "Not sure yet",
    messageLabel: "Anything you’d like us to know?",
    messageHint: "A sentence or two is plenty.",
    next: "Next",
  },
  reach: {
    heading: "How do we reach you?",
    nameLabel: "Your name",
    reachLegend: "Email or phone",
    reachHint: "Give us at least one so we can reply.",
    more: "Add business details (optional)",
    businessLabel: "Business name",
    websiteLabel: "Current website",
    back: "Back",
  },
};

export const contactAside = {
  heading: "Other ways to reach us",
  emailLabel: "Email",
  phoneLabel: "Phone",
  bookingHeading: "Book a call",
  bookingBody: "Pick a time that suits you for a short, no-pressure call about your website.",
  bookingLabel: "Book a call",
  areaHeading: "Where we work",
  responseHeading: "When you'll hear back",
};

export const contactNext = {
  heading: "What happens after you send it",
  steps: [
    {
      title: "We read it properly",
      body: "Corbin reads every message himself. No sales team, no auto-generated quote.",
    },
    {
      title: "You get a plain reply",
      body: "We answer your questions and tell you honestly whether we're a good fit for what you need.",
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
  link: { label: "Browse our services while you wait", href: "/services" },
};

/**
 * "Ask about <plan>" buttons on /pricing link to /contact?plan=<key>. The contact form reads the key, ticks the
 * matching service and starts the message, so the visitor doesn't have to say again which plan they meant.
 */
export const planEnquiries: Record<string, { name: string; service: string }> = {
  "business-site": { name: "Business site", service: "web-design" },
  "care-plan": { name: "Care plan", service: "hosting-maintenance" },
  "one-automation": { name: "One automation", service: "business-automations" },
  "office-bundle": { name: "Office bundle", service: "business-automations" },
  "automation-care": { name: "Monthly care for automations", service: "business-automations" },
};
