/**
 * Privacy policy copy. Final (Corbin, 2026-12-21; Analytics updated for Vercel Web Analytics 2026-12-24); change lastUpdated whenever the wording changes.
 * Written to be aware of Canada’s PIPEDA and Alberta’s PIPA. Open decisions use { tbd }.
 */
import type { LegalDocument } from "@/components/legal/types";

export const privacy: LegalDocument = {
  title: "Privacy policy",
  metaTitle: "Privacy policy | Falcon Ridge Media, Lethbridge",
  description:
    "How Falcon Ridge Media in Lethbridge, Alberta collects, uses and protects the details you send through our contact and free audit forms.",
  lead: "What we collect when you contact us, why we collect it, who else handles it, and how to see or change it. In short: we only ask for what we need to reply to you, and we don’t sell it or use it for advertising.",
  lastUpdated: "December 24, 2026",
  path: "/privacy",
  sections: [
    {
      heading: "Who we are",
      id: "who-we-are",
      blocks: [
        {
          p: [
            "Falcon Ridge Media is a small web studio based in Lethbridge, Alberta, run by Corbin. In this policy, “we” and “us” mean Falcon Ridge Media, and “you” means anyone who visits falconridgemedia.ca or sends us a message through it.",
          ],
        },
        {
          p: [
            "We handle personal information in line with Alberta’s Personal Information Protection Act (PIPA) and, where it applies, Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA). Corbin is the person responsible for privacy at Falcon Ridge Media.",
          ],
        },
      ],
    },
    {
      heading: "What we collect",
      id: "what-we-collect",
      blocks: [
        {
          p: [
            "We only collect personal information that you choose to give us through the ",
            { href: "/contact", text: "contact form" },
            " or the ",
            { href: "/free-audit", text: "free website audit form" },
            ". Depending on the form, that can include:",
          ],
        },
        {
          ul: [
            ["Your name"],
            ["Your business name"],
            ["Your email address"],
            ["Your phone number, if you give it"],
            ["Your current website address, if you have one"],
            ["Anything you write in the message box, such as what you need help with"],
          ],
        },
        {
          p: [
            "Please don’t send sensitive information (such as health or financial details) through the forms. We don’t need it to help you.",
          ],
        },
        {
          p: [
            "Just visiting the site does not require you to tell us who you are. See “Analytics” below for what is measured about visits in general.",
          ],
        },
      ],
    },
    {
      heading: "Why we collect it",
      id: "why-we-collect-it",
      blocks: [
        { p: ["We use the details you send us to:"] },
        {
          ul: [
            ["Reply to your message or question"],
            ["Prepare and send the free website audit you asked for"],
            ["Talk with you about a possible project, if you want one"],
            ["Keep a record of what we discussed, so we don’t ask you the same things twice"],
          ],
        },
        {
          p: [
            "By sending a form, you agree to us using your details for these purposes. We won’t add you to a mailing list, sell your information, or share it for anyone else’s marketing. If we ever want to use it for something new, we’ll ask you first.",
          ],
        },
      ],
    },
    {
      heading: "Where your information goes",
      id: "where-it-goes",
      blocks: [
        {
          p: [
            "When you send a form, our website host (Vercel) checks it and passes the details to a transactional email service (Resend), which delivers them as an email to Corbin’s business inbox. That inbox is hosted on Google Workspace (Gmail). The website itself does not keep a database of form submissions.",
          ],
        },
        {
          p: [
            "If you become a client and pay online, the payment goes through Stripe. Stripe receives your name, email address and your card or wallet details (such as Apple Pay) to process the payment. We never see or store your full card number. Stripe handles that information under ",
            { href: "https://stripe.com/privacy", text: "Stripe’s privacy policy", external: true },
            ".",
          ],
        },
        {
          p: [
            "These service providers handle your information on our behalf and only to deliver and store our email and to process payments. Some of them may store or process data outside Canada, including in the United States. When that happens, the information may be accessible to courts and authorities in that country under its laws.",
          ],
        },
        {
          p: ["We don’t share your information with anyone else unless the law requires us to."],
        },
      ],
    },
    {
      heading: "How long we keep it",
      id: "retention",
      blocks: [
        {
          p: [
            "We keep enquiry emails for 12 months after our last conversation, then delete them. If you become a client, we keep the records we need for the project and for tax purposes for as long as the law requires.",
          ],
        },
        {
          p: ["You can ask us to delete your enquiry sooner. See “Seeing or correcting your information” below."],
        },
      ],
    },
    {
      heading: "Analytics",
      id: "analytics",
      blocks: [
        {
          p: [
            "We use Vercel Web Analytics, from our website host, to see how the site is used. It’s cookieless and counts page views and a few actions, such as tapping the phone number, clicking the email address, and sending the contact or free audit form, without identifying you. It records which page you were on, the website that sent you, and general details such as your country, browser and type of device.",
          ],
        },
        {
          p: [
            "What you type into a form is never sent to analytics. Your name, email address, phone number and message only go to us, as described under “Where your information goes” above.",
          ],
        },
        {
          ul: [
            ["No cookies are set for analytics, so there’s no cookie banner."],
            ["No advertising trackers, retargeting pixels or social media trackers are used."],
            ["We don’t build profiles of individual visitors or follow you across other websites."],
          ],
        },
      ],
    },
    {
      heading: "Spam protection",
      id: "spam-protection",
      blocks: [
        {
          p: [
            "To keep automated spam out of our forms, we use Cloudflare Turnstile. When you load a form, Turnstile runs a short check in your browser to tell people from bots. To do this, Cloudflare processes technical details such as your IP address and browser information. Cloudflare says it does not use this data for advertising. You can read ",
            { href: "https://www.cloudflare.com/privacypolicy/", text: "Cloudflare’s privacy policy", external: true },
            ".",
          ],
        },
      ],
    },
    {
      heading: "Keeping it safe",
      id: "security",
      blocks: [
        {
          p: [
            "The site is served over an encrypted connection (HTTPS), and our email account is protected with a strong password and two-step sign-in. Only Corbin has access to your enquiry. No system is perfectly secure, but we take reasonable steps to protect what you send us.",
          ],
        },
      ],
    },
    {
      heading: "Seeing or correcting your information",
      id: "your-rights",
      blocks: [
        {
          p: [
            "You can ask us at any time to see the personal information we hold about you, to correct it, or to delete it. You can also withdraw your consent to us using it, though we may then be unable to help with your request.",
          ],
        },
        {
          p: [
            "To make a request, email ",
            { privacyEmail: true },
            ". We’ll reply within 30 days, as Alberta’s PIPA requires, and there is no charge for a simple request.",
          ],
        },
      ],
    },
    {
      heading: "Questions and complaints",
      id: "complaints",
      blocks: [
        {
          p: [
            "If you have a question or concern about how we handle your information, please contact us first at ",
            { privacyEmail: true },
            " and we’ll do our best to sort it out.",
          ],
        },
        {
          p: ["If you’re not satisfied with our answer, you can contact:"],
        },
        {
          ul: [
            [
              "The ",
              {
                href: "https://oipc.ab.ca/",
                text: "Office of the Information and Privacy Commissioner of Alberta",
                external: true,
              },
            ],
            [
              "The ",
              { href: "https://www.priv.gc.ca/", text: "Office of the Privacy Commissioner of Canada", external: true },
            ],
          ],
        },
      ],
    },
    {
      heading: "Changes to this policy",
      id: "changes",
      blocks: [
        {
          p: [
            "If we change how we handle personal information, we’ll update this page and the “Last updated” date at the top.",
          ],
        },
      ],
    },
  ],
  cta: {
    title: "Questions about your information?",
    lead: "Send a note and I’ll reply personally. No forms you don’t need, no mailing lists.",
  },
};
