/**
 * Website terms of use copy. Final (Corbin, 2026-12-21); change lastUpdated whenever the wording changes.
 * Covers use of this marketing site only. Client project work is under a separate written agreement.
 */
import type { LegalDocument } from "@/components/legal/types";

export const terms: LegalDocument = {
  title: "Terms of use",
  metaTitle: "Terms of use | Falcon Ridge Media, Lethbridge",
  description:
    "The terms for using the Falcon Ridge Media website. Client projects in Lethbridge and southern Alberta are covered by a separate written agreement.",
  lead: "The ground rules for using this website. They’re short, and they only cover the site itself, not the work we do for clients.",
  lastUpdated: "December 21, 2026",
  path: "/terms",
  sections: [
    {
      heading: "About these terms",
      id: "about",
      blocks: [
        {
          p: [
            "These terms apply to your use of falconridgemedia.ca, the website of Falcon Ridge Media, a web studio in Lethbridge, Alberta. By using the site, you agree to them. If you don’t agree, please don’t use the site. In these terms, “we”, “us” and “our” mean Falcon Ridge Media, which is run by Corbin.",
          ],
        },
      ],
    },
    {
      heading: "Client projects have their own agreement",
      id: "client-work",
      blocks: [
        {
          p: [
            "These terms do not cover website, hosting, SEO or any other work we do for clients. Every project is covered by a separate written agreement between Falcon Ridge Media and that client, which sets out the scope, price, timeline, ownership and other details. If anything on this website differs from your agreement, your agreement wins.",
          ],
        },
        {
          p: [
            "Prices, packages and descriptions on this site are a general guide. They are not an offer, and they only become binding once they’re in a signed agreement.",
          ],
        },
      ],
    },
    {
      heading: "Using the site",
      id: "using-the-site",
      blocks: [
        { p: ["You’re welcome to read, share and link to this site. Please don’t:"] },
        {
          ul: [
            ["Use it for anything unlawful, or to send spam or misleading messages through our forms"],
            ["Try to break, overload or get unauthorised access to the site or the services behind it"],
            ["Copy our design, text or images and present them as your own"],
          ],
        },
        {
          p: [
            "The text, design, logo and images on this site belong to Falcon Ridge Media unless we say otherwise. Work shown in our portfolio may belong to our clients and is shown with their permission. Work labelled “Concept” is our own sample work, not a client project.",
          ],
        },
      ],
    },
    {
      heading: "The content is general information",
      id: "no-warranty",
      blocks: [
        {
          p: [
            "We try to keep everything on this site accurate and up to date, but it is general information, not advice for your particular business. The site is provided “as is”, without any promise that it will always be available, error-free or complete. Before you make decisions based on something you read here, talk to us about your situation.",
          ],
        },
      ],
    },
    {
      heading: "Links to other websites",
      id: "links",
      blocks: [
        {
          p: [
            "This site links to other websites, such as client sites and privacy regulators. We don’t control those sites and aren’t responsible for their content or how they handle your information. A link is not an endorsement.",
          ],
        },
      ],
    },
    {
      heading: "Limit of liability",
      id: "liability",
      blocks: [
        {
          p: [
            "To the extent the law allows, Falcon Ridge Media is not liable for any loss or damage that comes from using this website or relying on its content, including lost profits or data. Nothing in these terms limits any rights you have that the law says cannot be limited.",
          ],
        },
      ],
    },
    {
      heading: "Privacy",
      id: "privacy",
      blocks: [
        {
          p: [
            "How we handle the details you send through our forms is explained in our ",
            { href: "/privacy", text: "privacy policy" },
            ".",
          ],
        },
      ],
    },
    {
      heading: "Governing law",
      id: "governing-law",
      blocks: [
        {
          p: [
            "These terms are governed by the laws of the Province of Alberta and the federal laws of Canada that apply there. Any dispute about them will be handled by the courts of Alberta.",
          ],
        },
      ],
    },
    {
      heading: "Changes to these terms",
      id: "changes",
      blocks: [
        {
          p: [
            "We may update these terms from time to time. When we do, we’ll change the “Last updated” date at the top of this page. Using the site after a change means you accept the updated terms.",
          ],
        },
      ],
    },
    {
      heading: "Contact",
      id: "contact",
      blocks: [
        {
          p: [
            "Questions about these terms? Email ",
            { email: true },
            " or use the ",
            { href: "/contact", text: "contact page" },
            ".",
          ],
        },
      ],
    },
  ],
  cta: {
    title: "Have a question we didn’t answer?",
    lead: "Ask Corbin directly. You’ll get a plain answer from a real person in Lethbridge.",
  },
};
