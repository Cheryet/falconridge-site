/**
 * Home page copy. Markup lives in src/components/home/*.
 * Rules: no invented stats, results, testimonials or prices. Anything undecided is rendered with <Tbd>.
 */
import type { FaqItem } from "@/lib/schema";
import { site, isTBD } from "@/config/site";

export const meta = {
  // 55 chars
  title: "Web design for Lethbridge businesses | Falcon Ridge Media",
  // under 155 chars
  description:
    "Falcon Ridge Media builds fast, mobile-friendly websites for Lethbridge and southern Alberta businesses, and helps you get found on Google and AI search.",
};

export const hero = {
  title: "Websites built to get Lethbridge businesses called",
  lead: "A Lethbridge studio for fast, phone-first sites people find on Google.",
  primary: { label: "Get a free website audit", href: "/free-audit" },
  secondary: { label: "See the Hansen’s site", href: "/work/hansens-excavating" },
  note: "Serving Lethbridge and southern Alberta",
};

export type TrustItem = { icon: "map-pin" | "phone" | "gauge" | "receipt"; title: string; text: string };

export const trust: { label: string; items: TrustItem[] } = {
  label: "Why local businesses work with me",
  items: [
    { icon: "map-pin", title: "Based in Lethbridge", text: "I live and work here, not in another province." },
    {
      icon: "phone",
      // Only promise a call once a phone number is published (see site.phone).
      title: isTBD(site.phone) ? "A local person, not a call centre" : "Local, real person you can call",
      text: "You talk to the person building your site.",
    },
    { icon: "gauge", title: "Fast, mobile-first sites", text: "Built for phones first, because that's where your customers are." },
    { icon: "receipt", title: "Plain-language pricing", text: "Clear starting prices, and I explain what you get." },
  ],
};

/**
 * The seven services as three groups. Prices come from src/content/pricing.ts (see ServicesOverview), never typed here.
 * Every service page stays linked from the menu, the footer and /services.
 */
export const servicesSection = {
  title: "What I do",
  linkLabel: "See all services",
  linkHref: "/services",
  groups: [
    {
      id: "websites",
      title: "Websites",
      text: "A fast, phone-first site built around your business, with hosting and care after launch if you want it.",
      href: "/services/web-design",
    },
    {
      id: "found",
      title: "Get found on Google",
      text: "Your Google Business Profile, local search and AI answers, kept up every month.",
      href: "/services/local-seo",
    },
    {
      id: "automations",
      title: "Automations",
      text: "Repeat office jobs, like sorting enquiries and drafting replies for you to approve, set up for you.",
      href: "/services/business-automations",
    },
  ],
};

/** The compact audit band between the services and Corbin. */
export const auditStrip = {
  text: "Not sure where your website stands? I’ll review your site and Google listing for free, in plain language.",
};

/** Meet Corbin. Built from the About page; the photo is the About page's (story.photo in src/content/about.ts). */
export const meetCorbin = {
  title: "Meet Corbin",
  paragraphs: [
    "I’m Corbin. I run Falcon Ridge Media on my own, so the person you talk to on the first call is the person who designs, builds and looks after your site.",
    "If you’re near Lethbridge, we can meet in person. Farther out, a phone or video call works just as well.",
  ],
  area: "Based in Lethbridge, working with businesses across southern Alberta.",
  linkLabel: "More about me",
  linkHref: "/about",
};

export const featuredWork = {
  title: "Hansen’s Excavating",
  /** One sentence: the hero already shows the site, so this section only says what the job was. */
  summary: "My first client project: a one-page site for a family excavation and trucking company in Taber.",
  imageAlt: "The home page of the Hansen’s Excavating website, with the company name and a link to get in touch",
  linkLabel: "Read the Hansen’s case study",
};

export type Step = { icon: "phone-call" | "pen-tool" | "rocket" | "sprout"; title: string; text: string };

export const howItWorks: { title: string; steps: Step[] } = {
  title: "How it works",
  steps: [
    { icon: "phone-call", title: "Call", text: "A short chat about your business and what the site needs to do." },
    { icon: "pen-tool", title: "Design", text: "I plan the pages and show you the design before I build anything." },
    { icon: "rocket", title: "Build and launch", text: "I build it, set up the Google basics and put it live." },
    { icon: "sprout", title: "Care", text: "If you want, I keep it updated, backed up and easy to find." },
  ],
};



export const faq: { title: string; lead: string; linkLabel: string; linkHref: string; items: FaqItem[] } = {
  title: "Questions owners ask first",
  lead: "Short answers to what local business owners ask me most.",
  linkLabel: "Read all FAQs",
  linkHref: "/faq",
  items: [
    {
      question: "How much does a website cost?",
      answer:
        "It depends on how many pages you need and what the site has to do. My prices are published on the pricing page, so you can see the starting point before we talk.",
    },
    {
      question: "Do I own my website and domain?",
      answer:
        "Yes. Your domain and your content belong to you. If you ever decide to move on, you can take them with you.",
    },
    {
      question: "Do you only work with businesses in Lethbridge?",
      answer:
        "I’m based in Lethbridge and work with businesses across southern Alberta. I’m happy to meet in person where I can, or talk by phone or video call.",
    },
    {
      question: "What is AI search visibility?",
      answer:
        "More people now ask tools like ChatGPT, Gemini, Perplexity and Google's AI Overviews for recommendations. AI search visibility is the work of making your business clear and easy for those tools to find and name.",
    },
  ],
};

export const cta = {
  title: "Ready to talk about your website?",
};

/* UNUSED since 2026-12-17: the home page no longer shows these sections. Delete them together with
   src/components/home/WhyLocal.astro and src/components/home/Industries.astro (left for Corbin to remove). */
export const whyLocal = {
  title: "Lethbridge, and the towns around it",
  lead: "You can meet the person building your website, and they know where your customers live.",
  points: [
    {
      title: "Meet in person",
      text: "We can sit down over coffee in Lethbridge or visit your shop. Some things are easier to explain face to face.",
    },
    {
      title: "We know the market",
      text: "We know how people in Lethbridge and nearby towns search, and which nearby places your customers come from.",
    },
    {
      title: "Someone who answers",
      text: "When you need a change, you reach a person, not a ticket queue. Small studio, direct line.",
    },
  ],
  areaLabel: "Towns we serve include",
};

export const industries = {
  title: "Trades, kitchens, shops and services",
  lead: "The kinds of businesses that keep southern Alberta running.",
  items: [
    {
      icon: "hard-hat",
      title: "Trades",
      text: "Contractors, excavators, plumbers and electricians who need the phone to ring.",
    },
    {
      icon: "utensils",
      title: "Restaurants",
      text: "Menus, hours and directions that are easy to find on a phone.",
    },
    {
      icon: "store",
      title: "Retail",
      text: "Shops that want nearby customers to find them and walk in.",
    },
    {
      icon: "briefcase",
      title: "Service companies",
      text: "Clinics, cleaners, salons and other local services that run on bookings and calls.",
    },
  ],
} as const;
