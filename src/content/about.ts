/**
 * Copy for /about. First person from Corbin.
 * Only confirmed facts are stated: Corbin is a software developer, owner and sole developer of
 * Falcon Ridge Media, based in Lethbridge, builds and grows websites for local businesses, and
 * built the Hansen’s Excavating site. Everything else is a { tbd } prompt for Corbin to fill.
 */

/** A run of text: plain string, a visible TBD prompt, or a link. */
export type Segment = string | { tbd: string } | { text: string; href: string };
export type RichParagraph = Segment[];

export const meta = {
  title: "About Falcon Ridge Media | Lethbridge web developer",
  description:
    "Meet Corbin, a Lethbridge software developer behind Falcon Ridge Media. Websites for local businesses that you own, with honest pricing.",
};

export const hero = {
  title: "A local developer for local businesses",
  lead: "Falcon Ridge Media is me, Corbin, a software developer in Lethbridge.",
};

/**
 * A paragraph that still has a { tbd } part is waiting on Corbin's own words. Pages render only finished paragraphs,
 * so the story reads complete without them (no visible [TBD] on the live site). Fill the tbd part to bring it back.
 */
export const isFinished = (p: RichParagraph) => !p.some((part) => typeof part === "object" && "tbd" in part);

export const story = {
  heading: "Who you'll be working with",
  greeting: "Hi, I'm Corbin.",
  paragraphs: [
    [
      "I run Falcon Ridge Media on my own. The person you talk to on the first call is the person who designs, builds and looks after your site.",
    ],
    ["I've been writing software for ", { tbd: "years of experience" }, ". Before this, I ", { tbd: "background: where Corbin has worked or what he has built" }, "."],
    [
      "I started Falcon Ridge Media because ",
      { tbd: "why Corbin started the business, in his words" },
      ".",
    ],
    [
      "My first client project was the website for ",
      { text: "Hansen’s Excavating", href: "/work/hansens-excavating" },
      ". It's the work I want to keep doing: a clear, fast site built to make calling you easy.",
    ],
    [
      "If you're near Lethbridge, we can meet in person. Farther out, a phone or video call works just as well.",
    ],
  ] satisfies RichParagraph[],
  signature: { name: "Corbin", role: "Owner and developer, Falcon Ridge Media" },
  photoAlt: "Corbin, owner of Falcon Ridge Media",
  /** Corbin's portrait (import it from src/assets). Left undefined until he supplies one; the section lays out without it. */
  photo: undefined as ImageMetadata | undefined,
};

export const name = {
  heading: "Why “Falcon Ridge”",
  paragraphs: [
    [{ tbd: "the meaning or story behind the name Falcon Ridge, in Corbin's words" }],
    [
      "The falcon in the logo, and the open prairie and big sky around Lethbridge, are the idea I built the look around. Calm, local and clear-sighted, which is how I want working with me to feel.",
    ],
  ] satisfies RichParagraph[],
};

export const values = {
  heading: "What you can count on",
  lead: "Three commitments I make to every client, big or small.",
  items: [
    {
      icon: "receipt",
      title: "Honest pricing",
      body: "You get a clear price in writing before any work starts. No surprise invoices, and no paying for things you don't need.",
    },
    {
      icon: "message",
      title: "Fast responses",
      body: "You deal with me directly, not a ticket queue. Every message gets a plain-language reply within one business day.",
    },
    {
      icon: "unlock",
      title: "Yours to keep",
      body: "Once it's paid for, your website, its design and your words belong to you, and the domain is in your name. If you ever want to move on, you take everything with you.",
    },
  ],
};

export const area = {
  heading: "Where I work",
  lead: "I'm based in Lethbridge and work with businesses across southern Alberta, including:",
  note: "Not on the list? Get in touch anyway. Most of the work happens online, so distance is rarely a problem.",
};

export const cta = {
  title: "Let's talk about your website",
  lead: "Ask me anything about your website, or start with a free, plain-language review of your current site. No obligation.",
};
