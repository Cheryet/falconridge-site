/**
 * POST /api/audit: the free website audit form (src/components/forms/AuditForm.tsx).
 * Set PUBLIC_FORM_ENDPOINT_AUDIT=/api/audit in the build environment to connect the form.
 */
import { formHandler, isEmail, lines, str } from "./_lib/forms.js";

export const POST = formHandler({
  sentPath: "/free-audit",
  action: "audit",
  check(f) {
    const business = str(f, "business", 120);
    const noWebsite = str(f, "noWebsite", 10) === "yes" || str(f, "noWebsite", 10) === "true";
    const website = noWebsite ? "" : str(f, "website", 300);
    const email = str(f, "email", 254);
    if (!business) return { ok: false, error: "Business name is required." };
    if (!noWebsite && !website)
      return { ok: false, error: "Website address is required, or tick that you don't have one." };
    if (!isEmail(email)) return { ok: false, error: "A valid email address is required." };
    return {
      ok: true,
      subject: `Free audit request: ${business}`,
      replyTo: email,
      text: lines([
        ["Business", business],
        ["Website", noWebsite ? "No website yet" : website],
        ["Email", email],
        ["Sent from", str(f, "page", 200) + str(f, "query", 300)],
        ["Sent at", str(f, "submittedAt", 40)],
      ]),
    };
  },
});
