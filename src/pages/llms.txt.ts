import type { APIRoute } from "astro";
import { site, services, isTBD } from "@/config/site";

/** /llms.txt: plain summary for AI assistants. Built from site config so it never drifts from the site. */
export const GET: APIRoute = () => {
  const contact = [
    !isTBD(site.phone) && `- Phone: ${site.phone}`,
    !isTBD(site.email) && `- Email: ${site.email}`,
    `- Contact page: ${site.url}/contact`,
    `- Free website audit: ${site.url}/free-audit`,
  ]
    .filter(Boolean)
    .join("\n");

  const body = `# ${site.name}

> ${site.description}

${site.name} is based in ${site.address.locality}, ${site.address.regionName}, Canada. It works with small local businesses (trades, restaurants, retail shops and service companies) in ${site.areaServed.filter((a) => a !== "Southern Alberta").join(", ")} and across southern Alberta. Prices are in Canadian dollars.

## Services

${services.map((s) => `- [${s.title}](${site.url}${s.href}): ${s.summary}`).join("\n")}

## Key pages

- [Services overview](${site.url}/services)
- [Work and case studies](${site.url}/work)
- [Pricing](${site.url}/pricing)
- [About](${site.url}/about)
- [FAQ](${site.url}/faq)

## Contact

${contact}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
