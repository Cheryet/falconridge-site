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
  title: "Websites that get Lethbridge businesses called",
  lead: "A Lethbridge studio for fast, phone-first sites people find on Google.",
  primary: { label: "Get a free website audit", href: "/free-audit" },
  secondary: { label: "See the Hansen’s site", href: "/work/hansens-excavating" },
  note: "Serving Lethbridge and southern Alberta",
};

export type TrustItem = { icon: "map-pin" | "phone" | "gauge" | "receipt"; title: string; text: string };

export const trust: { label: string; items: TrustItem[] } = {
  label: "Why local businesses work with us",
  items: [
    { icon: "map-pin", title: "Based in Lethbridge", text: "We live and work here, not in another province." },
    {
      icon: "phone",
      // Only promise a call once a phone number is published (see site.phone).
      title: isTBD(site.phone) ? "A local person, not a call centre" : "Local, real person you can call",
      text: "You talk to the person building your site.",
    },
    { icon: "gauge", title: "Fast, mobile-first sites", text: "Built for phones first, because that's where your customers are." },
    { icon: "receipt", title: "Plain-language pricing", text: "Clear starting prices, and we explain what you get." },
  ],
};

export const servicesSection = {
  title: "A site first, then getting found",
  lead: "A website that works on a phone, then the work that keeps it found: Google, Maps and AI answers.",
  linkLabel: "See all services",
  linkHref: "/services",
};

export const featuredWork = {
  title: "Hansen’s Excavating",
  lead: "Real work for a real southern Alberta business, shown as it is.",
  client: "Hansen’s Excavating",
  industry: "Excavation and trucking, southern Alberta",
  summary:
    "A one-page website for a family-run excavation and trucking company. It lays out their services, tells their story and gives visitors a clear way to get in touch.",
  imageAlt: "The home page of the Hansen’s Excavating website, with the company name and a link to get in touch",
  linkLabel: "Read the Hansen’s case study",
  allWorkLabel: "See all work",
};

export type Step = { icon: "phone-call" | "pen-tool" | "rocket" | "sprout"; title: string; text: string };

export const howItWorks: { title: string; lead: string; steps: Step[] } = {
  title: "From first call to live site",
  lead: "Four stages, and you always know which one you're in.",
  steps: [
    {
      icon: "phone-call",
      title: "Discovery call",
      text: "A short chat about your business, your customers and what you need the website to do. No pressure.",
    },
    {
      icon: "pen-tool",
      title: "Design",
      text: "We plan your pages and design how they look. You see it and give feedback before anything is built.",
    },
    {
      icon: "rocket",
      title: "Build and launch",
      text: "We build a fast, mobile-friendly site, set up the basics for Google, and put it live on your domain.",
    },
    {
      icon: "sprout",
      title: "Care and grow",
      text: "We keep it updated, backed up and secure, and help more local customers find you over time.",
    },
  ],
};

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

export const faq: { title: string; lead: string; linkLabel: string; linkHref: string; items: FaqItem[] } = {
  title: "Questions owners ask first",
  lead: "Short answers to what local business owners ask us most.",
  linkLabel: "Read all FAQs",
  linkHref: "/faq",
  items: [
    {
      question: "How much does a website cost?",
      answer:
        "It depends on how many pages you need and what the site has to do. Our prices are published on our pricing page, so you can see the starting point before we talk.",
    },
    {
      question: "Do I own my website and domain?",
      answer:
        "Yes. Your domain and your content belong to you. If you ever decide to move on, you can take them with you.",
    },
    {
      question: "Do you only work with businesses in Lethbridge?",
      answer:
        "We're based in Lethbridge and work with businesses across southern Alberta. We're happy to meet in person where we can, or talk by phone or video call.",
    },
    {
      question: "What is AI search visibility?",
      answer:
        "More people now ask tools like ChatGPT, Gemini, Perplexity and Google's AI Overviews for recommendations. AI search visibility is the work of making your business clear and easy for those tools to find and name.",
    },
  ],
};

export const cta = {
  title: "Not sure where your website stands?",
  lead: "A free, plain-language review of your site, your Google listing and your AI search visibility.",
};
