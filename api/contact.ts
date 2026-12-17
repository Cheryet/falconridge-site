/**
 * POST /api/contact: the contact form (src/components/forms/ContactForm.tsx).
 * Set PUBLIC_FORM_ENDPOINT_CONTACT=/api/contact in the build environment to connect the form.
 */
import { formHandler, isEmail, lines, list, str, text } from "./_lib/forms.js";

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
  // Limits match the maxlength attributes in src/components/forms/ContactForm.astro.
  fields: {
    name: 120,
    email: 254,
    phone: 40,
    message: 5000,
    business: 120,
    website: 300,
    services: { list: 12, each: 40 },
    plan: 60,
  },
  check(f) {
    const name = str(f, "name");
    const email = str(f, "email");
    const phone = str(f, "phone");
    if (!name) return { ok: false, error: "Your name is required." };
    if (!email && !phone) return { ok: false, error: "An email address or phone number is required." };
    if (email && !isEmail(email)) return { ok: false, error: "That email address doesn't look right." };
    const message = text(f, "message");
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
        ["Business", str(f, "business")],
        ["Website", str(f, "website")],
        ["Interested in", services.map((s) => SERVICE_NAMES[s] ?? s).join(", ")],
        ["Plan asked about", str(f, "plan")],
        ["Message", message],
        ["Sent from", str(f, "page")],
        ["Sent at", str(f, "submittedAt")],
      ]),
    };
  },
});
