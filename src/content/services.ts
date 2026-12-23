/**
 * Page copy for /services and the service pages, keyed by service slug.
 * Service names, summaries, hrefs and groups live in src/config/site.ts; this file holds the long copy.
 *
 * Rules (CLAUDE.md): no prices, no promised rankings or results, no invented clients or stats.
 * Pricing hints describe how something is billed and link to /pricing; numbers live there.
 */
import type { FaqItem } from "@/lib/schema";

export type Point = { title: string; body: string };

export type ServiceContent = {
  /** <title>, under 60 characters. */
  metaTitle: string;
  /** Meta description, under 155 characters. */
  metaDescription: string;
  /** Longer description for the Service JSON-LD node. */
  schemaDescription: string;
  /** Hero lead: the service’s one-line promise, twelve words or fewer. */
  heroLead: string;
  problem: { title: string; lead: string; points: Point[] };
  /** Optional deep-dive section, shown after the problem (used by AI search visibility). */
  /** The hero headline when it isn't the service name. The name then sits above it as a small label, and stays the
   * page title and breadcrumb, for search (business automations, 2026-12-22). */
  heroTitle?: string;
  /** The button and short line under the interactive examples (business automations). */
  examplesAction?: { label: string; href: string; note: string };
  deepDive?: {
    title: string;
    lead: string;
    points: Point[];
    caveat: { title: string; body: string[] };
  };
  included: { title: string; lead: string; items: Point[] };
  process: { title: string; lead: string; steps: Point[] };
  audience: { title: string; lead: string; goodFit: string[]; notFit: string[] };
  faqs: FaqItem[];
  /** `href` sends "See pricing" to a section of /pricing; defaults to /pricing. */
  pricing: { title: string; body: string; href?: string };
  /** Slugs of services to suggest at the end of the page. */
  related: string[];
  cta: { title: string; lead: string };
  /**
   * The page’s main and second action, in the hero and the closing panel. Defaults to the free audit and
   * "Ask a question". Set it where an audit isn’t the natural next step (Corbin, 2026-12-17).
   */
  actions?: { primary: { label: string; href: string }; secondary: { label: string; href: string } };
};

export const servicesOverview = {
  metaTitle: "Web design and local SEO services in Lethbridge",
  metaDescription:
    "Web design, redesign, hosting, Google Business Profile, local SEO, AI search visibility and automations for Lethbridge and southern Alberta businesses.",
  title: "Services for local businesses in Lethbridge",
  lead: "Build the site, then get found on Google, Maps and AI.",
  fit: {
    title: "How the services fit together",
    lead: "Most businesses need a few of these working together.",
    points: [
      {
        title: "Your website is the base",
        body: "The one place online you fully control. Everything else points back to it.",
      },
      {
        title: "Google is where people look first",
        body: "Your Google Business Profile and local SEO decide if nearby searchers find you.",
      },
      {
        title: "AI assistants read the same signals",
        body: "ChatGPT, Gemini and Perplexity lean on your site, listing and reviews too.",
      },
      {
        title: "Care keeps it working",
        body: "Updates, backups and small changes, looked after for you on a care plan.",
      },
    ] satisfies Point[],
  },
  notSure: {
    title: "Not sure what you need?",
    body: 'Start with the free audit: your site (or Google listing), phone layout, speed and AI visibility. You get a plain summary of what to do first, even if that is "nothing yet".',
  },
  cta: {
    title: "See where your business stands online",
    lead: "Request a free audit and I’ll tell you, in plain language, which of these would actually help your business.",
  },
};

export const serviceContent: Record<string, ServiceContent> = {
  "web-design": {
    metaTitle: "Website design in Lethbridge | Falcon Ridge Media",
    metaDescription:
      "Fast, mobile-first websites for Lethbridge and southern Alberta businesses. Clear pages, easy contact, built to be found on Google and in AI search.",
    schemaDescription:
      "Custom website design and build for small local businesses in Lethbridge and southern Alberta: mobile-first, fast-loading pages with clear calls to action, on-page SEO basics, structured data and a contact form. Every site is custom-coded.",
    heroLead: "A fast website, built for phones and designed to make calling you easy.",
    problem: {
      title: "What a new website fixes",
      lead: "People check you online before they call. If your site fails them on a phone, they call the next name.",
      points: [
        {
          title: "No site, or just a social page",
          body: "Customers want your services, your area and a way to reach you, without logging in to anything.",
        },
        {
          title: "Visitors cannot tell what you do",
          body: "If the first screen does not say what and where, people leave. A clear headline and call button fix most of it.",
        },
        {
          title: "Google has little to go on",
          body: "Search engines and AI assistants need clear text about your services and area to work with.",
        },
      ],
    },
    included: {
      title: "What’s included",
      lead: "Every website project includes all of this. Page count depends on your business.",
      items: [
        { title: "Discovery call", body: "Your work, customers and goals" },
        { title: "Page plan and content help", body: "A page map, and help with the words" },
        { title: "Hand-built site", body: "Designed from scratch for your business, on every package" },
        { title: "Mobile-first build", body: "Phones first, then tablets and desktops" },
        { title: "Fast loading", body: "Opens quickly, even on a weak signal" },
        { title: "Clear calls to action", body: "Tap-to-call, a form or a booking link" },
        { title: "Accessibility basics", body: "Contrast, keyboard use, image descriptions (WCAG)" },
        { title: "On-page SEO foundations", body: "Titles, headings and local wording" },
        { title: "Structured data", body: "Schema markup naming your business, area, services" },
        { title: "Contact form", body: "To your inbox, with spam protection" },
        { title: "Launch and handover", body: "Tested, live, and yours: domain and content" },
      ],
    },
    process: {
      title: "How a website project works",
      lead: "From first call to launch, you approve each stage.",
      steps: [
        { title: "Discovery call", body: "In person in Lethbridge or by phone. Goals, pages, timeline." },
        { title: "Plan and content", body: "I map the pages and gather or write the words and photos." },
        { title: "Design", body: "You see the main pages and give feedback until it is right." },
        { title: "Build and test", body: "Tested on phones, tablets and desktops for speed and access." },
        { title: "Launch", body: "Domain connected, site sent to Google, form checked." },
        { title: "After launch", body: "Run it yourself, or add a care plan and I handle it." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Small local businesses that want a site that does a job.",
      goodFit: [
        "Trades and contractors who get most work by phone",
        "Restaurants, cafés and shops with hours, menus or products",
        "Service businesses that want enquiries or bookings",
        "New businesses in southern Alberta starting from scratch",
      ],
      notFit: ["Complex web apps or customer portals", "Projects that need a big agency team"],
    },
    faqs: [
      {
        question: "How long does a new website take?",
        answer:
          "Typically 2 to 3 weeks for a Starter site and 4 to 6 weeks for a Business site, once I have your content. You get the timeline in writing before any work starts. Content (words and photos) is usually the step that takes longest.",
      },
      {
        question: "Do I need to write the content myself?",
        answer:
          "No. You know your business best, so I’ll ask you questions, but I can write or tidy the words for you. You review and approve everything before it goes live.",
      },
      {
        question: "Who owns the website?",
        answer:
          "You do, once the build is paid for: the design, the code, the words and the photos, and the domain is registered in your own name. If you ever move on, you take it all with you.",
      },
      {
        question: "Will my new website show up on Google?",
        answer:
          "I build every site so Google can read and understand it, and I submit it to Google at launch. No one can promise a ranking, though. Your Google Business Profile and local SEO make a big difference too.",
      },
    ],
    pricing: {
      title: "How website projects are priced",
      body: "A new website is a one-time project fee, based mostly on the number of pages and how much content help you need. The pricing page lists what each package includes, so you can see where you fit before we talk.",
    },
    related: ["hosting-maintenance", "google-business-profile", "local-seo"],
    cta: {
      title: "Ready for a new website?",
      lead: "Start with a free audit of your current online presence, or ask me a question about your business.",
    },
  },

  "website-redesign": {
    metaTitle: "Website redesign in Lethbridge | Falcon Ridge Media",
    metaDescription:
      "Redesign an old, slow or hard-to-update website. I keep what works, fix what doesn’t and protect your Google visibility during the move.",
    schemaDescription:
      "Website redesign for small businesses in Lethbridge and southern Alberta: a review of the current site, a new mobile-first design and build, content moved and improved, and redirects set up so existing search visibility is protected.",
    heroLead: "Rebuild your slow, dated site and keep what already brings customers.",
    problem: {
      title: "Signs it’s time for a redesign",
      lead: "Worth it when your site costs you customers or time, rarely for looks alone.",
      points: [
        {
          title: "It’s hard to use on a phone",
          body: "Tiny text, crowded buttons, pinch and zoom. Phone visitors give up quickly.",
        },
        {
          title: "It’s slow or breaks",
          body: "Old themes and plugins slow it down. Slow pages lose visitors and Google ground.",
        },
        {
          title: "Nobody can update it",
          body: "The builder is gone or the login lost, so hours and services go stale.",
        },
      ],
    },
    included: {
      title: "What’s included",
      lead: "Everything in a new website, plus the steps that make the move safe.",
      items: [
        { title: "Review of your current site", body: "Speed, phone layout, pages Google sends visitors to" },
        { title: "Keep what works", body: "Pages that already rank are kept and improved" },
        { title: "New design", body: "Mobile-first, around your brand and customers" },
        { title: "Content clean-up", body: "Outdated text rewritten, gaps like hours filled" },
        { title: "Redirects", body: "301 forwards, so old links still land right" },
        { title: "Fast, modern build", body: "Lean pages, not heavy themes and plugins" },
        { title: "SEO and structured data", body: "Titles, headings and schema markup done properly" },
        { title: "Accessibility fixes", body: "Contrast, keyboard use and images, to WCAG" },
        { title: "Domain and email care", body: "Your domain and business email left undisturbed" },
        { title: "Post-launch check", body: "Errors in Google Search Console, fixed" },
      ],
    },
    process: {
      title: "How a redesign works",
      lead: "Like a new website, with extra care so nothing is lost in the move.",
      steps: [
        { title: "Review", body: "Your current site, analytics and Search Console data." },
        { title: "Plan", body: "Which pages stay, merge or go, and where each old address points." },
        { title: "Design", body: "You see the main pages and give feedback before I build." },
        { title: "Build and test", body: "Built alongside the old site, which stays live until then." },
        { title: "Switch over", body: "New site live, redirects on, old links tested." },
        { title: "Watch and fix", body: "For a few weeks I check Search Console and fix errors." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "You have a website, but it is not pulling its weight.",
      goodFit: [
        "Sites built years ago that look broken on phones",
        "Old WordPress themes or page builders, slow or hard to update",
        "Services, area or prices that changed since it was built",
        "Owners who lost access to the site or their web person",
      ],
      notFit: ["Sites that only need a few text changes (a care plan may do)", "Custom software"],
    },
    faqs: [
      {
        question: "Will I lose my Google rankings if I redesign?",
        answer:
          "Rankings can dip during any move, which is why I plan redirects for every old page address and keep content that already performs. That protects most of what you have built up. No one can guarantee rankings, but a careful move avoids the common mistakes.",
      },
      {
        question: "Can you redesign a site you didn’t build?",
        answer:
          "Yes. Most redesigns start from someone else’s site. I need access to your domain settings, and to the old site if possible. If logins are lost, I help you recover them.",
      },
      {
        question: "Do I have to move away from WordPress?",
        answer:
          "Not always. I’ll tell you honestly whether rebuilding or fixing the current site makes more sense. For most small business sites, a simpler, faster build is easier and cheaper to look after.",
      },
      {
        question: "Will my email stop working?",
        answer:
          "It should not. Email and the website are usually separate settings on your domain. I check how your email is set up before I change anything.",
      },
    ],
    pricing: {
      title: "How redesigns are priced",
      body: "A redesign is a one-time project fee, like a new website, based on the size of the site and how much content needs work. See the pricing page for packages and what each includes.",
    },
    related: ["web-design", "hosting-maintenance", "local-seo"],
    cta: {
      title: "Find out what your site needs",
      lead: "My free audit looks at your site’s speed, phone layout, Google listing and AI visibility, and tells you whether a redesign is worth it.",
    },
  },

  "hosting-maintenance": {
    metaTitle: "Website hosting and care plans | Falcon Ridge Media",
    metaDescription:
      "Hosting, updates, backups and small edits for your website, looked after by a real person in Lethbridge. You get on with running your business.",
    schemaDescription:
      "Website hosting and monthly care plans for small businesses in Lethbridge and southern Alberta: fast hosting, security updates, backups, uptime monitoring, small content edits and a monthly check-in.",
    heroLead: "Hosting, updates, backups and small changes, handled by someone local.",
    problem: {
      title: "Why websites need looking after",
      lead: "A site is not finished at launch. Small problems grow if nobody watches.",
      points: [
        {
          title: "Out-of-date details",
          body: "An old phone number or last year’s menu costs you customers and trust.",
        },
        {
          title: "Security and breakages",
          body: "Outdated software is the most common way small sites get hacked or break.",
        },
        {
          title: "No one to call",
          body: "You need a person who knows your site, not a ticket queue.",
        },
      ],
    },
    included: {
      title: "What’s included",
      lead: "The routine work that keeps a site healthy. Edit time depends on the plan.",
      items: [
        { title: "Fast, secure hosting", body: "With HTTPS, the browser padlock" },
        { title: "Software and security updates", body: "Everything your site runs on, current" },
        { title: "Backups", body: "Regular copies, ready to restore" },
        { title: "Uptime monitoring", body: "I hear if it goes down, often first" },
        { title: "Small edits", body: "Text, hours, photos or prices, by email" },
        { title: "Monthly check-in", body: "What I did, and what needs you" },
        { title: "Form and email checks", body: "Your contact form still delivers" },
        { title: "Domain and renewal reminders", body: "Domain and certificates never lapse" },
        { title: "A local contact", body: "One person in Lethbridge who answers" },
      ],
    },
    process: {
      title: "How it works",
      lead: "Getting started is simple, whether I built your site or not.",
      steps: [
        { title: "Set up or move", body: "Set up at launch, or moved from your current host if it makes sense." },
        { title: "Monitoring starts", body: "Uptime monitoring and backups on, forms checked." },
        { title: "Ask for changes", body: "Email me. I make the edit and tell you when it is live." },
        { title: "Monthly check-in", body: "Updates and checks, then a short note on what I did." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Owners who want the site to just work, without becoming a web person.",
      goodFit: [
        "Clients whose new site or redesign I just launched",
        "Businesses whose current web person has moved on",
        "Owners who would rather email a change than log in",
        "Anyone whose site has gone without updates for a while",
      ],
      notFit: [
        "Large sites that need a full-time developer or daily changes",
        "Fully managed platforms like Shopify (I can still help with edits)",
      ],
    },
    faqs: [
      {
        question: "Can you host a website you didn’t build?",
        answer:
          "Often, yes. I look at how it is built first. Some sites are easy to move; others are better left where they are, with me handling updates and edits.",
      },
      {
        question: "What counts as a small edit?",
        answer:
          "Things like changing text, hours, prices or staff, swapping photos, or adding a short section to a page. A new page or a new feature is usually quoted separately. I’ll always tell you first if something falls outside your plan.",
      },
      {
        question: "Am I locked into a contract?",
        answer:
          "There is a 3-month minimum, then the plan runs month to month and you can cancel with 30 days’ notice. Your site’s files go to you when you leave, and I can move it to a new host for a flat $99.",
      },
      {
        question: "What happens if my site goes down?",
        answer:
          "Uptime monitoring runs around the clock and alerts me. Outages are covered any day of the week, and I respond within 24 hours. A backup is taken on every change, so a broken site can be restored to a working copy.",
      },
    ],
    pricing: {
      title: "How care plans are priced",
      body: "Hosting and care is a monthly plan. A grow plan adds ongoing local SEO and AI visibility work on top. The pricing page lists what each plan includes.",
    },
    related: ["web-design", "local-seo", "ai-search-visibility"],
    cta: {
      title: "Want someone looking after your site?",
      lead: "Tell me what you have now. I’ll tell you plainly whether a care plan makes sense.",
    },
    actions: {
      primary: { label: "Ask about a care plan", href: "/contact?service=hosting-maintenance" },
      secondary: { label: "See care plan prices", href: "/pricing#monthly-plans" },
    },
  },

  "google-business-profile": {
    metaTitle: "Google Business Profile setup in Lethbridge",
    metaDescription:
      "Set up, verify and optimise your Google Business Profile so you show up on Google Maps and local searches in Lethbridge and southern Alberta.",
    schemaDescription:
      "Google Business Profile setup and optimisation for businesses in Lethbridge and southern Alberta: claiming and verification help, complete business details, categories, services, photos, a review routine and ongoing updates.",
    heroLead: "Your Google listing set up properly, so people choose you.",
    problem: {
      title: "Why your Google listing matters",
      lead: "Local searches often show a map of three businesses before any website. Your profile decides if you are one.",
      points: [
        {
          title: "Missing or unclaimed",
          body: "Google may show a listing built from scraps, with wrong hours. You cannot fix it until you claim it.",
        },
        {
          title: "Half-filled",
          body: "Without the right category, services and photos, Google shows you less and customers call less.",
        },
        {
          title: "Few or old reviews",
          body: "People read reviews before they call. Recent, genuine reviews build trust.",
        },
      ],
    },
    included: {
      title: "What’s included",
      lead: "A complete, accurate listing that matches your website exactly.",
      items: [
        { title: "Claim or create your profile", body: "Found and claimed, or made new" },
        { title: "Verification help", body: "By video, phone, email or postcard" },
        { title: "Accurate business details", body: "Matching your website word for word" },
        { title: "Primary and secondary categories", body: "A strong signal, chosen carefully" },
        { title: "Services and description", body: "What you do and where, plainly" },
        { title: "Photos", body: "Your work, team, premises or vehicles" },
        { title: "Service-area setup", body: "Your area shown, home address hidden" },
        { title: "Review routine", body: "A link to ask for reviews, and replies" },
        { title: "Website link and tracking", body: "See the visits that come from Maps" },
        { title: "Duplicate and spam clean-up", body: "Duplicates that split reviews, reported" },
      ],
    },
    process: {
      title: "How it works",
      lead: "Most of it happens in the first weeks, depending on Google’s verification.",
      steps: [
        { title: "Check what exists", body: "What Google and Maps show today, right or wrong." },
        { title: "Claim and verify", body: "You stay the owner. I’m added as a manager." },
        { title: "Fill it out", body: "Categories, services, hours, area and photos, matching your site." },
        { title: "Start the review routine", body: "A review link and a short message for happy customers." },
        { title: "Keep it current", body: "On a grow plan: updates, photos, accurate hours and services." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Any business serving a local area, at your place or theirs.",
      goodFit: [
        "Trades and contractors who travel to customers",
        "Restaurants, cafés and shops with a storefront",
        "Service businesses that rely on being found on Google Maps",
        "Businesses that moved or changed name or phone number",
      ],
      notFit: [
        "Online-only businesses (Google does not allow a profile)",
        "Anyone after fake or paid reviews. Google removes them",
      ],
    },
    faqs: [
      {
        question: "Do I need a website if I have a Google Business Profile?",
        answer:
          "A profile alone can bring calls, but a website gives Google and customers much more to go on, and it is something you fully control. The two work best together, with the same details on both.",
      },
      {
        question: "Can I hide my home address?",
        answer:
          "Yes. If you work at your customers' locations and do not serve people at home, Google lets you hide the address and show a service area instead. I set that up for you.",
      },
      {
        question: "Will I still own my profile?",
        answer: "Yes. You stay the primary owner. I’m added as a manager, and you can remove me at any time.",
      },
      {
        question: "Can you get us more reviews?",
        answer:
          "I give you an easy routine for asking real customers for reviews. I don’t write reviews or offer rewards for them, because that breaks Google’s rules and can get reviews removed.",
      },
    ],
    pricing: {
      title: "How it’s priced",
      body: "Profile setup comes with every website package and with the Care and Grow plans, and ongoing upkeep is part of the Grow plan. The pricing page shows what is included where.",
    },
    related: ["local-seo", "ai-search-visibility", "web-design"],
    cta: {
      title: "How does your Google listing look?",
      lead: "My free audit checks your Google Business Profile along with your website, and tells you what to fix first.",
    },
  },

  "local-seo": {
    metaTitle: "Local SEO for Lethbridge businesses | Falcon Ridge Media",
    metaDescription:
      "Local SEO for Lethbridge and southern Alberta businesses: clear service pages, consistent listings and Google signals that help nearby customers find you.",
    schemaDescription:
      "Local search engine optimisation for small businesses in Lethbridge and southern Alberta: technical and on-page fixes, location and service pages, consistent business listings, Google Business Profile work and monthly reporting.",
    heroLead: "Search engine optimisation that gets you found by customers nearby.",
    problem: {
      title: "What local SEO solves",
      lead: "Being on Google is not being found. Local SEO closes that gap.",
      points: [
        {
          title: "You only show up for your own name",
          body: "People who know you find you. People searching your service find competitors.",
        },
        {
          title: "Your details don’t match",
          body: "Different numbers, addresses or spellings make Google unsure who you are.",
        },
        {
          title: "Your site doesn’t say enough",
          body: "One page listing everything gives Google little. Pages per service and area help.",
        },
      ],
    },
    included: {
      title: "What’s included",
      lead: "The practical work that matters most for a small local business.",
      items: [
        { title: "Local SEO audit", body: "Where you show up today, in plain words" },
        { title: "Keyword research", body: "The words local customers actually search" },
        { title: "Service and area pages", body: "Each service and town, written for people" },
        { title: "On-page fixes", body: "Titles, headings, links, image descriptions" },
        { title: "Technical fixes", body: "Speed, mobile, broken links, indexing" },
        { title: "Consistent NAP", body: "Name, address, phone identical everywhere" },
        { title: "Local citations", body: "Bing, Apple and Canadian directories" },
        { title: "Google Business Profile", body: "Kept current, since it drives map results" },
        { title: "Structured data", body: "Schema markup for type, area and services" },
        { title: "Monthly report", body: "What I did, what changed, what is next" },
      ],
    },
    process: {
      title: "How it works",
      lead: "Steady work over months, not a one-time switch.",
      steps: [
        { title: "Audit and baseline", body: "Where you show up today, recorded to compare later." },
        { title: "Fix the foundations", body: "Technical problems, titles, NAP and your Google profile first." },
        { title: "Build out content", body: "Service and area pages, based on what people search." },
        { title: "Listings and links", body: "Trusted directories and genuine local mentions." },
        { title: "Report and adjust", body: "Each month, what changed and what to do next." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Your customers are nearby and search before they buy.",
      goodFit: [
        "Trades and home services covering Lethbridge and nearby towns",
        "Restaurants, shops and clinics that rely on foot traffic",
        "Businesses entering a new town or adding a service",
        "Owners who want steady improvement without paying for ads",
      ],
      notFit: ["Businesses that need results next week (ads are faster)", "National or online-only businesses"],
    },
    faqs: [
      {
        question: "How long does local SEO take to work?",
        answer:
          "It usually takes months, not weeks, and depends on your competition and starting point. Fixing errors and your Google listing can help sooner; content and reputation build over time. I report each month so you can see what is happening.",
      },
      {
        question: "Can you guarantee first place on Google?",
        answer:
          "No, and you should be wary of anyone who does. Google decides rankings. I do the work that helps and tell you honestly what I see.",
      },
      {
        question: "What is NAP and why does it matter?",
        answer:
          "NAP stands for name, address and phone number. When these match exactly across your website, Google Business Profile and directories, Google and AI tools are more confident they are all the same business.",
      },
      {
        question: "Is local SEO different from Google Ads?",
        answer:
          "Yes. Ads put you at the top for as long as you pay. Local SEO builds your unpaid (organic) visibility, which takes longer but keeps working without a per-click cost.",
      },
    ],
    pricing: {
      title: "How local SEO is priced",
      body: "Ongoing local SEO is part of the monthly Grow plan, along with care and AI visibility work. The Starter site includes basic on-page SEO, and the Business site adds local SEO foundations. See the pricing page for details.",
    },
    related: ["google-business-profile", "ai-search-visibility", "website-redesign"],
    cta: {
      title: "See how you show up locally",
      lead: "My free audit checks your site and Google listing and explains, in plain words, what is holding you back.",
    },
  },

  "ai-search-visibility": {
    metaTitle: "AI search visibility for Lethbridge businesses",
    metaDescription:
      "Help ChatGPT, Gemini, Perplexity and Google AI Overviews understand and mention your business. Honest, practical AI search work for southern Alberta.",
    schemaDescription:
      "AI search visibility for local businesses in Lethbridge and southern Alberta: consistent business details across the web, Google Business Profile work, review routines, structured data, llms.txt, AI-crawler access, quotable page content and local citations, with regular checks of what AI assistants say.",
    heroLead: "Help ChatGPT, Gemini, Perplexity and Google’s AI describe you accurately.",
    problem: {
      title: "Why AI search matters locally",
      lead: 'Ask an assistant "who’s a good electrician in Lethbridge?" and it names a few. Thin or messy information leaves you out.',
      points: [
        {
          title: "AI gives a few names, not a page of results",
          body: "A search page shows ten links and a map. An AI answer may name two or three.",
        },
        {
          title: "AI tools can get you wrong",
          body: "They repeat old hours, wrong services or an old phone number found online.",
        },
        {
          title: "Most small businesses haven’t started",
          body: "It is new for everyone. The basics are good local SEO, done carefully.",
        },
      ],
    },
    deepDive: {
      title: "How AI assistants pick businesses",
      lead: "They answer from training and from live web searches, which matter most locally. These are the signals they lean on.",
      points: [
        {
          title: "Consistent NAP across the web",
          body: "NAP is your business name, address (or service area) and phone number. When it is identical on your website, Google, Bing, Apple Maps, Facebook and directories, an AI tool can be confident these are all the same business and combine what they say.",
        },
        {
          title: "A complete Google Business Profile",
          body: "Google’s AI Overviews and Gemini draw on Google’s own business data. Your categories, services, hours, service area and photos feed directly into how they describe you. Bing Places and Apple Business Connect play a similar role for other tools.",
        },
        {
          title: "Reviews, and what they say",
          body: 'Assistants often summarise reviews: how many, how recent and what people mention. A review that says "fixed our furnace in Coaldale the same day" tells an AI what you do and where, better than five stars alone.',
        },
        {
          title: "Clear structured data",
          body: "Structured data (schema markup) is code on your site, invisible to visitors, that states plain facts in a format machines read: your business type, services, area, hours and contact details. It removes guesswork.",
        },
        {
          title: "An llms.txt file",
          body: "llms.txt is a short plain-text file at the root of your site that summarises who you are, what you offer and which pages matter. It is a newer, proposed standard and not every AI tool reads it yet, but it is cheap to add and easy to keep current.",
        },
        {
          title: "Quotable, direct answers on your pages",
          body: 'AI tools lift sentences that answer a question directly. "We repair furnaces and boilers in Lethbridge, Coaldale and Taber" is quotable. "Your comfort is our passion" is not. Plain facts about services, area and process near the top of each page help.',
        },
        {
          title: "Mentions on trusted local sources",
          body: "Being listed or mentioned on sources AI tools trust, such as the local chamber of commerce, community sites, local news and industry associations, gives assistants independent confirmation that you exist and what you do.",
        },
        {
          title: "Letting AI crawlers in",
          body: "Some sites accidentally block the bots that AI companies use to read the web, such as GPTBot, ClaudeBot and PerplexityBot. I check your robots.txt (the file that tells bots what they can read) and make sure they can reach your pages.",
        },
      ],
      caveat: {
        title: "An honest caveat",
        body: [
          "No one can guarantee an AI assistant will mention your business, not me and not anyone else. Answers change by day, person and wording, and the tools change without notice.",
          "I make your information accurate, consistent and easy to read, check regularly and tell you plainly what I see. The same work helps your Google presence, so it is not wasted if AI tools change.",
        ],
      },
    },
    included: {
      title: "What I actually do",
      lead: "Concrete, checkable work. You see every change.",
      items: [
        { title: "AI baseline check", body: "Your customers' questions, asked of each tool" },
        { title: "NAP clean-up", body: "Outdated listings found and corrected" },
        { title: "Google Business Profile", body: "Completed and matched to your site" },
        { title: "Bing Places and Apple Business Connect", body: "The other maps AI tools and phones use" },
        { title: "Structured data", body: "Business, services and FAQs, tested" },
        { title: "llms.txt", body: "A plain summary file for AI tools" },
        { title: "AI crawler access", body: "A robots.txt that lets them read" },
        { title: "Quotable page content", body: "Services, area and process, said directly" },
        { title: "FAQ content", body: "Short answers, marked up for machines" },
        { title: "Review routine", body: "Reviews that mention the job and town" },
        { title: "Local citations", body: "Trusted local and industry sources" },
        { title: "Regular re-checks", body: "Same questions again, changes reported" },
      ],
    },
    process: {
      title: "How it works",
      lead: "Built on solid local SEO: fix what is broken, then add what is missing.",
      steps: [
        { title: "Ask the assistants", body: "What AI tools say about you today, mistakes included." },
        { title: "Fix the facts", body: "NAP corrected, and Google, Bing and Apple listings completed." },
        { title: "Make your site machine-readable", body: "Structured data, llms.txt and crawler access, tested." },
        { title: "Make your pages quotable", body: "Key pages and FAQ answers that say what, where and how." },
        { title: "Build outside confirmation", body: "Your review routine, and mentions on trusted local sources." },
        { title: "Re-check and report", body: "The same questions over months, and an honest report." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Ready for how people now search, without the hype.",
      goodFit: [
        "Businesses doing well on Google that want AI search too",
        "Businesses AI describes wrongly (old hours, wrong services)",
        "Trades, clinics and restaurants people ask AI about",
        "Owners who want the groundwork done once, then kept current",
      ],
      notFit: [
        "Anyone after a guaranteed mention or a quick trick",
        "Businesses with no website or Google listing yet (start there)",
      ],
    },
    faqs: [
      {
        question: "Can you guarantee ChatGPT will recommend my business?",
        answer:
          "No. No one can. AI answers vary by person, wording and day, and the tools change often. I make your information accurate, consistent and easy for AI tools to read, then report honestly on what I see.",
      },
      {
        question: "How is this different from SEO?",
        answer:
          "It overlaps a lot. Both rely on a clear website, a complete Google listing, consistent details and reviews. AI visibility adds things like llms.txt, AI crawler access, structured data and writing pages as direct, quotable answers.",
      },
      {
        question: "What is llms.txt?",
        answer:
          "It is a short text file at yourwebsite.ca/llms.txt that summarises your business and links to key pages, written for AI tools. It is a newer, proposed standard, so not every tool reads it yet, but it costs little to add.",
      },
      {
        question: "Which AI tools does this cover?",
        answer:
          "The work helps any tool that reads the web, including ChatGPT, Gemini, Perplexity, Claude, Microsoft Copilot and Google’s AI Overviews. I check the main ones directly in my reports.",
      },
      {
        question: "Does your own website do this?",
        answer:
          "Yes. This site has structured data on every page, an llms.txt file and a robots.txt that welcomes AI crawlers. It is a working example of what I set up for clients.",
      },
    ],
    pricing: {
      title: "How AI visibility work is priced",
      body: "The groundwork is part of the Business site, and ongoing checks and upkeep are part of the monthly Grow plan, together with local SEO. The pricing page explains what each option includes.",
    },
    related: ["local-seo", "google-business-profile", "web-design"],
    cta: {
      title: "What does AI say about you?",
      lead: "My free audit includes a check of how your business shows up in AI search, with plain advice on what to fix first.",
    },
  },

  "business-automations": {
    metaTitle: "Business automations in Lethbridge | Falcon Ridge Media",
    metaDescription:
      "Quotes followed up, enquiries answered and reviews asked for, so your business loses fewer jobs to a busy week. One automation from $999.",
    schemaDescription:
      "Business automations for small businesses in Lethbridge and southern Alberta: new email enquiries sorted, with draft replies the owner approves before sending, leads logged in a spreadsheet, quote requests added to a calendar or job list, review requests after a job and invoice reminders, built on the email, spreadsheet and calendar tools the business already uses.",
    heroTitle: "Stop losing jobs to a busy week",
    heroLead: "I set up the follow-ups, replies and review requests you never get to, so fewer jobs slip away.",
    problem: {
      title: "Where the jobs slip away",
      lead: "You’re good at the work. It’s the messages around it that get dropped when you’re busy.",
      points: [
        {
          title: "Enquiries wait for an answer",
          body: "A quote request sits in the inbox until evening. By then, the customer may have called someone else.",
        },
        {
          title: "Quotes go quiet",
          body: "You sent the price and never heard back. Some of those people just needed a nudge.",
        },
        {
          title: "Good work goes unseen",
          body: "Your customers are happy, but nobody asked them for a review, so the next person can’t tell.",
        },
      ],
    },
    deepDive: {
      title: "What I can set up for you",
      lead: "An automation is a set of steps that runs by itself when something happens, like a new email or a finished job. You agree the steps once, and they run the same way every time. These are common ones for local trades and shops.",
      points: [
        {
          title: "Answer new leads while they’re still looking",
          body: "The reply is already written when you see the message. Each new email is sorted by type: a quote request, a question or something else. For quotes and questions, a reply is drafted in your words and waits for you to approve it. The sender is added to your sheet, and you get a short text saying who wrote and what they need. Everything else stays in your inbox as usual.",
        },
        {
          title: "Win quotes you’d have let slip",
          body: "When a quote goes quiet, a polite follow-up goes out on day 3 and day 7, in your words. It stops as soon as they reply, and you get a text so you can call them.",
        },
        {
          title: "Let people know you got their message",
          body: "They hear back right away instead of wondering and calling the next name on the list. When someone fills in the contact form on your website, they get a short note saying you have their message, and the details go straight into your sheet or job list, so nothing gets lost in the inbox.",
        },
        {
          title: "Turn missed calls into call-backs",
          body: "You were on a ladder. They still hear from you. If your phone service can send missed-call alerts, the caller can get a text back saying you will call them soon, and the call is added to your list for the day. I check what your phone service supports before promising this one.",
        },
        {
          title: "Stop typing the same details twice",
          body: "Get part of your evening back. A request for a site visit or a quote becomes an entry in your calendar or job list, with the address, the job and the contact details filled in, ready for you to confirm a time.",
        },
        {
          title: "Get more reviews without having to ask",
          body: "More reviews help new customers trust you. When you mark a job as done, the customer gets a short thank-you with a link to leave a Google review. You choose the wording and how long after the job it goes out.",
        },
        {
          title: "Get paid without the awkward call",
          body: "A polite reminder goes out for you. When an invoice passes its due date, a polite reminder goes out from your own email on a schedule you choose. It stops as soon as the invoice is marked paid.",
        },
      ],
      caveat: {
        title: "You stay in charge",
        body: [
          "Personal replies are saved as drafts, and nothing sends until you approve it. Routine messages, like a quote follow-up or a review request, go out on their own in wording you approved first. You can pause them any time.",
          "I don’t automate the calls that need you: pricing a job, handling a complaint, or anything you would not want sent without a look.",
        ],
      },
    },
    included: {
      title: "What’s included",
      lead: "Each automation is built around how you already work, on tools you already use.",
      items: [
        { title: "A look at your week", body: "Where the repeat tasks are, and which to start with" },
        { title: "The steps in plain words", body: "Written out for you to check before I build" },
        { title: "Built on your tools", body: "Gmail or Outlook, Google Sheets, your calendar" },
        {
          title: "Drafts, not blind replies",
          body: "You approve personal replies one by one, and the wording of routine messages once",
        },
        { title: "Testing on real examples", body: "Run on past emails or jobs before it goes live" },
        { title: "Error alerts", body: "If a step fails, I hear about it" },
        { title: "An off switch", body: "Pause it any time; your data stays where it is" },
        { title: "Handover notes", body: "What it does and when, written down for you" },
      ],
    },
    process: {
      title: "How an automation project works",
      lead: "One task at a time, starting with the one that costs you the most time.",
      steps: [
        { title: "Talk it through", body: "A call about the jobs that eat your week, and which one to start with." },
        { title: "Map the steps", body: "I write each step in plain words. You check it matches how you work." },
        { title: "Connect your tools", body: "Access only to the email, sheet or calendar the task needs." },
        { title: "Build and test", body: "I run it on past examples until the results look right to you." },
        { title: "Go live", body: "It starts with new emails or jobs. You approve replies as they come in." },
        { title: "Look after it", body: "I watch for errors and adjust it as your business changes." },
      ],
    },
    audience: {
      title: "Who it’s for",
      lead: "Owners who spend their evenings on the inbox and the paperwork.",
      goodFit: [
        "Trades and contractors who get quote requests by email or web form",
        "Shops and service businesses answering the same questions every week",
        "Owners who keep leads or jobs in a spreadsheet",
        "Small teams that want follow-ups to happen without a sticky note",
      ],
      notFit: [
        "Businesses that want personal replies sent with no human check",
        "Larger companies with an IT team and custom software",
        "Work that is different every time, with no repeat steps",
      ],
    },
    faqs: [
      {
        question: "What is a business automation?",
        answer:
          "A set of steps that runs by itself when something happens. For example: when a new email arrives, sort it, draft a reply, add the sender to your sheet and text you a summary. You agree the steps once, and they run the same way every time.",
      },
      {
        question: "Will it email my customers without me?",
        answer:
          "Only the routine messages you’ve agreed to, like a quote follow-up, a review request or a \u201cwe got your message\u201d note. You approve the wording first. Personal replies are saved as drafts for you to read, edit and send.",
      },
      {
        question: "Who writes the draft replies?",
        answer:
          "Drafts start from your own wording: your hours, services, areas and the answers you usually give. An AI writing tool can help fit each draft to the email it answers. You read every one before it is sent.",
      },
      {
        question: "What tools does it work with?",
        answer:
          "Most of the everyday ones: Gmail or Outlook, Google Sheets or Excel online, Google Calendar or Outlook calendar, website forms and text messages. If you use a job or invoicing app, I check whether it can connect before I promise anything.",
      },
      {
        question: "How long does setup take, and what does it cost?",
        answer:
          "Usually about 2 weeks once you have approved the written steps. The price depends on how many steps and tools are involved, and after the first call you get a timeline and a quote, including monthly care, before any work starts.",
      },
      {
        question: "What happens if something breaks?",
        answer:
          "If a step fails, for example because a password changed, the automation stops and I get an alert. Your emails and data stay where they are. I fix it and tell you what happened.",
      },
      {
        question: "What happens to the automation if I stop monthly care?",
        answer:
          "Automations run on my accounts while I look after them, so monthly care is part of the setup for at least the first 3 months. After that you can stop with 30 days’ notice, and I move the automation to accounts in your name for a flat $99. You then pay for the tools directly, roughly $50 to $70 a month, and I can fix things at an hourly rate if you need me.",
      },
      {
        question: "Are review requests and reminders allowed under Canada’s anti-spam law?",
        answer:
          "They can be. I set them up with consent wording and an unsubscribe line, as Canada’s Anti-Spam Legislation (CASL) expects for messages to customers.",
      },
      {
        question: "Is my customers' information safe?",
        answer:
          "The automation gets access only to the accounts a task needs. Your records stay in your own email, sheets and calendar. Details pass through the tools that run the automation, and I tell you which ones before we start. If an AI tool helps write drafts, I tell you which one and what it sees. You can remove access at any time.",
      },
    ],
    pricing: {
      title: "How automations are priced",
      body: "Each automation is a one-time setup, quoted before work starts based on the steps and tools involved. One automation starts at $999. Monthly care is $149, covers the tools, and is required for the first 3 months. After that, you keep care or run it yourself.",
      href: "/pricing#automations",
    },
    related: ["web-design", "google-business-profile", "hosting-maintenance"],
    cta: {
      title: "Where are jobs slipping away?",
      lead: "Tell me in a sentence or two. I’ll tell you plainly whether an automation would help.",
    },
    actions: {
      primary: { label: "Tell me what’s slipping", href: "/contact?service=business-automations" },
      secondary: { label: "See automation prices", href: "/pricing#automations" },
    },
    examplesAction: {
      label: "Tell me what’s slipping",
      href: "/contact?service=business-automations",
      note: "I started out as an electrician, working in building automation and controls. I know what a busy week on the tools does to the inbox.",
    },
  },
};
