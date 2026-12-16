import { site, isTBD, type Service } from "@/config/site";

/** JSON-LD helpers. BaseLayout always adds `organization()`; pages pass extra nodes via the `schema` prop. */

const orgId = `${site.url}/#organization`;

export function organization() {
  const node: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/og/default.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
      ...(isTBD(site.address.street) ? {} : { streetAddress: site.address.street }),
      ...(isTBD(site.address.postalCode) ? {} : { postalCode: site.address.postalCode }),
    },
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs: [...site.sameAs],
  };
  if (!isTBD(site.email)) node.email = site.email;
  if (!isTBD(site.phone)) node.telephone = site.phoneHref;
  return node;
}

export function service(s: Service, extra: { description?: string; offers?: unknown } = {}) {
  return {
    "@type": "Service",
    "@id": `${site.url}${s.href}#service`,
    name: s.title,
    serviceType: s.title,
    description: extra.description ?? s.summary,
    url: `${site.url}${s.href}`,
    provider: { "@id": orgId },
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(extra.offers ? { offers: extra.offers } : {}),
  };
}

export type FaqItem = { question: string; answer: string };

export function faqPage(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export type Crumb = { name: string; href: string };

export function breadcrumbs(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.href}`,
    })),
  };
}
