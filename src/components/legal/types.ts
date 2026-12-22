/**
 * Structure for long-form legal copy (privacy, terms).
 * Text is a list of segments so open decisions can render as <Tbd> and links stay typed.
 */
export type Segment =
  | string
  | { tbd: string } // visible [TBD: ...] marker
  | { href: string; text: string; external?: boolean } // link
  | { email: true } // the site email from config, or a TBD marker if not set
  | { privacyEmail: true }; // the privacy contact email from config

export type Inline = Segment[];

export type Block = { p: Inline } | { ul: Inline[] };

export type LegalSection = { heading: string; id: string; blocks: Block[] };

export type LegalDocument = {
  title: string; // h1
  metaTitle: string; // under 60
  description: string; // under 155
  lead: string;
  /** Shown under the title, e.g. "December 21, 2026". */
  lastUpdated: string;
  path: string;
  sections: LegalSection[];
  cta: { title: string; lead: string };
};
