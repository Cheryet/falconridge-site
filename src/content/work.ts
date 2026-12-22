/**
 * Copy for /work and the case study pages.
 * Facts about Hansen’s Excavating come only from the site Corbin built for them
 * (../Hosting/Hansen_Excavating/public). Anything not shown there is marked TBD in the UI.
 * Never add results, quotes or numbers here unless Corbin confirms them.
 */
import type { ImageMetadata } from "astro";
import { hansens } from "@/config/site";
import hansensDesktop from "@/assets/work/hansens-desktop.png";
import hansensMobile from "@/assets/work/hansens-mobile.png";
import hansensServices from "@/assets/work/hansens-services.png";

export type CaseStudySummary = {
  /** Project or client name, used as the card heading. */
  title: string;
  href: string;
  industry: string;
  location: string;
  summary: string;
  /** What was done, as real service names, e.g. "Website design". */
  tags: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** Concept or sample work must be labelled (CLAUDE.md). Real client work leaves this false. */
  concept?: boolean;
};

export const workPage = {
  title: "Work | Falcon Ridge Media, Lethbridge",
  description:
    "Websites Falcon Ridge Media has built for local businesses in southern Alberta, starting with Hansen’s Excavating, a family excavation company in Taber.",
  heroTitle: "Work",
  heroLead: "Real websites for local businesses, each with a short write-up.",
  gridTitle: "Projects",
  moreNote:
    "Falcon Ridge Media is a young studio, so this list is short for now. New projects will be added here as they launch.",
  cta: {
    title: "Want a site like this?",
    lead: "Start with a free, plain-language review of your current website, or ask me a question.",
  },
};

export const caseStudies: CaseStudySummary[] = [
  {
    title: hansens.name,
    href: hansens.href,
    industry: "Excavation and trucking contractor",
    location: "Taber, southern Alberta",
    summary:
      "A one-page website for a family-run excavation and trucking company: services, company history, recent work, tap-to-call numbers and a quote form.",
    tags: ["Website design", "Hosting and care"],
    image: hansensDesktop,
    imageAlt:
      "The top of the Hansen’s Excavating website on a desktop screen: a white header with the logo and a red phone button, and the company name over a bulldozer at work on a dirt site.",
  },
];

export type Feature = { icon: string; title: string; body: string };

export const hansensCase = {
  title: "Hansen’s Excavating case study | Falcon Ridge Media",
  description:
    "How Falcon Ridge Media built a one-page website for Hansen’s Excavating, a family excavation and trucking company in Taber, Alberta.",
  heroLead: "A one-page site for a family excavation company in Taber.",
  facts: [
    { label: "Client", value: hansens.name },
    { label: "Industry", value: "Excavation and trucking contractor" },
    { label: "Location", value: "Taber, southern Alberta" },
    { label: "What I did", value: "Design, build and hosting setup" },
  ],
  screens: {
    desktop: hansensDesktop,
    desktopAlt:
      "The Hansen’s Excavating homepage on a desktop screen. A white header holds the logo, the menu and a red tap-to-call button. The hero shows a bulldozer on a dirt site behind the company name, with a phone button and a Request Quote button.",
    mobile: hansensMobile,
    mobileAlt:
      "The same homepage on a phone. The menu collapses to a single button, and the company name, tagline, a full-width phone button and a Request Quote button stack over the bulldozer photo.",
    caption: "The homepage on desktop and on a phone, as it is live today.",
    services: hansensServices,
    servicesAlt:
      "The What We Do section: a grid of six photo cards, for Excavation, Trucking, Grading, Oil & Gas, Land Reclamation and Acreage Development.",
  },
  challengeTitle: "The challenge",
  challengeIntro:
    "Hansen’s has been family owned and operated since 1976. Three generations work in the business, and the second generation runs it. For a contractor like this, a website has to answer two questions quickly:",
  challengeQuestions: ["Does this company do the job I need?", "How do I reach them?"],
  /** The original brief in Corbin’s or Hansen’s own words. Shown only once Corbin supplies it. */
  brief: undefined as string | undefined,
  builtTitle: "What I built",
  builtLead:
    "A single scrolling page where each section has one job: show the work, tell the story, and make it easy to call or ask for a quote.",
  features: [
    {
      icon: "phone",
      title: "Tap-to-call everywhere",
      body: "The main number sits in the header and in every call to action. The contact section lists the owner and two operators, each with their own tap-to-call number, plus the email and the yard address in Taber.",
    },
    {
      icon: "hammer",
      title: "Services at a glance",
      body: "Six photo cards, from excavation and trucking to oil and gas, land reclamation and acreage development, each with a photo from a real job.",
    },
    {
      icon: "history",
      title: "Three generations, one story",
      body: "A heritage section with a timeline (1976, 1989, 2022): from Roger and Marlene Hansen’s single backhoe to Devin running the business today.",
    },
    {
      icon: "images",
      title: "Their latest work",
      body: "An Instagram section shows the company’s recent posts, so the site keeps showing new jobs without anyone editing it.",
    },
    {
      icon: "share",
      title: "A quote request in one step",
      body: "A short form asks for name, phone, email, the service needed and project details. Sending it opens the visitor’s email app with everything filled in.",
    },
    {
      icon: "smartphone",
      title: "Works on phones",
      body: "On small screens the menu folds behind one button and the call and quote buttons go full width, easy to hit with a thumb.",
    },
  ] satisfies Feature[],
  // Results and testimonial: real, verifiable ones only, supplied by Corbin. Each row is hidden until it exists,
  // so the section reads complete without them (Corbin, 2026-12-16).
  resultsTitle: "Results",
  /** Shown only once results exist. Never describe results that have not been measured. */
  resultsLead: "",
  resultsTitleEmpty: "See it live",
  resultsLeadEmpty: "The site is live, so you can try it on your own phone.",
  measuredLabel: "Measured results",
  results: undefined as string | undefined,
  testimonialTitle: "In their words",
  /**
   * Draft written by Corbin’s request (2026-12-21); Hansen’s agreed to a testimonial. It renders only once Hansen’s have
   * approved this exact wording: then set approved to true. If they change a word, change it here first.
   * It claims nothing that isn’t in the case study (no results or numbers).
   */
  testimonialDraft: {
    quote:
      "Corbin made the whole thing easy. He took the time to learn how our business works, and now people can find us, see the work we do and call us straight from their phone.",
    by: "Hansen’s Excavating",
    approved: false,
  },
  get testimonial(): { quote: string; by: string } | undefined {
    const t = this.testimonialDraft;
    return t.approved ? { quote: t.quote, by: t.by } : undefined;
  },
  liveTitle: "See the live site",
  cta: {
    title: "Run a trade in southern Alberta?",
    lead: "I build websites like this one: clear services, real photos and a phone number people can tap. Start with a free review of your current site.",
  },
};
