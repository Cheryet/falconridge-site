/**
 * Vercel Web Analytics (added 2026-12-24, named on /privacy under "Analytics"). Cookieless: counts page views and a few
 * actions without identifying visitors. In production the script loads from the site's own origin
 * (/_vercel/insights/script.js), so the CSP needs no change; in `npm run dev` it only logs to the console.
 *
 * Custom events never carry anything a visitor typed or anything that identifies them: no names, emails, phone
 * numbers or message text. Only the event name and where on the page the link was (header, footer, page).
 * - "Phone tap" and "Email click": any tel: or mailto: link, caught once here by delegation.
 * - "Contact form sent" and "Free audit sent": fired by src/scripts/forms.ts after the server confirms the send.
 */
import { inject, track } from "@vercel/analytics";

inject();

/** Which part of the page a link sits in. A fixed label, never the link's text or address. */
const placement = (el: Element) => (el.closest("header, dialog") ? "header" : el.closest("footer") ? "footer" : "page");

document.addEventListener("click", (e) => {
  const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="tel:"], a[href^="mailto:"]');
  if (!link) return;
  track(link.href.startsWith("tel:") ? "Phone tap" : "Email click", { placement: placement(link) });
});
