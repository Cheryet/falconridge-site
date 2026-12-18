/**
 * POST /api/audit: the free website audit form (src/components/forms/AuditForm.astro).
 * Set PUBLIC_FORM_ENDPOINT_AUDIT=/api/audit in the build environment to connect the form.
 */
import { formHandler, isEmail, lines, str } from "./_lib/forms.js";

export const POST = formHandler({
  sentPath: "/free-audit",
  action: "audit",
  // Limits match the maxlength attributes in src/components/forms/AuditForm.astro.
  fields: { business: 120, website: 300, email: 254, query: 300 },
  check(f) {
    const business = str(f, "business");
    // No website yet: the form points those visitors to /contact instead (Corbin, 2026-12-17).
    const website = str(f, "website");
    const email = str(f, "email");
    if (!business) return { ok: false, error: "Business name is required." };
    if (!website) return { ok: false, error: "Website address is required." };
    if (!isEmail(email)) return { ok: false, error: "A valid email address is required." };
    return {
      ok: true,
      subject: `Free audit request: ${business}`,
      replyTo: email,
      text: lines([
        ["Business", business],
        ["Website", website],
        ["Email", email],
        ["Sent from", str(f, "page") + str(f, "query")],
        ["Sent at", str(f, "submittedAt")],
      ]),
    };
  },
});
