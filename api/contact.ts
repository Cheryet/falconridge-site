/**
 * POST /api/contact: the contact form (src/components/forms/ContactForm.tsx).
 * Set PUBLIC_FORM_ENDPOINT_CONTACT=/api/contact in the build environment to connect the form.
 */
import { formHandler, isEmail, lines, list, str } from "./_lib/forms.js";

const SLUG = /^[a-z0-9-]{2,40}$/;

/** Names for the email, matching the service chips (shortTitle in src/config/site.ts). Unknown slugs show as sent. */
const SERVICE_NAMES: Record<string, string> = {
  "web-design": "Website design",
  "website-redesign": "Website redesign",
  "hosting-maintenance": "Hosting and care",
  "google-business-profile": "Google Business Profile",
  "local-seo": "Local SEO",
  "ai-search-visibility": "AI search visibility",
  "business-automations": "Business automations",
  "not-sure": "Not sure yet",
};

export const POST = formHandler({
  sentPath: "/contact",
  action: "contact",
  check(f) {
    const name = str(f, "name", 120);
    const email = str(f, "email", 254);
    const phone = str(f, "phone", 40);
    if (!name) return { ok: false, error: "Your name is required." };
    if (!email && !phone) return { ok: false, error: "An email address or phone number is required." };
    if (email && !isEmail(email)) return { ok: false, error: "That email address doesn't look right." };
    const message = str(f, "message", 5000);
    if (!message) return { ok: false, error: "A message is required." };
    const services = list(f, "services")
      .filter((s) => SLUG.test(s))
      .slice(0, 12);
    return {
      ok: true,
      subject: `New enquiry from ${name}`,
      replyTo: email || undefined,
      text: lines([
        ["Name", name],
        ["Email", email],
        ["Phone", phone],
        ["Business", str(f, "business", 120)],
        ["Website", str(f, "website", 300)],
        ["Interested in", services.map((s) => SERVICE_NAMES[s] ?? s).join(", ")],
        ["Plan asked about", str(f, "plan", 60)],
        ["Message", message],
        ["Sent from", str(f, "page", 200)],
        ["Sent at", str(f, "submittedAt", 40)],
      ]),
    };
  },
});
