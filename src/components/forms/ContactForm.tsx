/**
 * Contact form island (/contact). Render with client:idle (hydrated before the visitor reaches it, so the site's own validation always runs).
 * One step (Corbin, 2026-12-17): name, email or phone, and a message are required; the services are optional chips,
 * and business name and website sit behind "Add business details". Without JavaScript it is the same ordinary form,
 * posting natively.
 * Presets: /contact?plan=care-plan (from a pricing card) ticks that plan's service and starts the message;
 * /contact?service=business-automations (from a service page) ticks that service and shows its own message hint.
 * 21st.dev references: see form-kit.tsx.
 *
 * ── Backend contract (implemented in api/; see docs/launch.md) ──────────────────────────
 * Endpoint: PUBLIC_FORM_ENDPOINT_CONTACT (passed in as `endpoint`).
 *
 * With JavaScript: POST, Content-Type: application/json, Accept: application/json
 *   {
 *     "form": "contact",
 *     "name": string,              // required
 *     "email": string,             // email OR phone is required; "" if blank
 *     "phone": string,             // email OR phone is required; "" if blank
 *     "message": string,           // required
 *     "business": string,          // optional, "" if blank
 *     "website": string,           // optional, normalised to start with https:// when given
 *     "services": string[],        // optional; service slugs from src/config/site.ts, or "not-sure"
 *     "plan": string,              // plan name when the visitor came from a pricing card (?plan=), else ""
 *     "fax_number": string,        // honeypot: must be "". If not empty, return 200 and drop it.
 *     "page": string,              // pathname the form was sent from
 *     "submittedAt": string        // ISO 8601, from the browser
 *     "turnstileToken": string,    // Cloudflare Turnstile token ("" when no site key); verified server-side
 *   }
 *   Respond 2xx (ideally {"ok": true}) on success, 4xx/5xx on failure. The island only checks res.ok.
 *
 * Without JavaScript (progressive enhancement): the same field names arrive as
 *   application/x-www-form-urlencoded (`services` repeated once per ticked chip; `website` not normalised).
 *   The browser enforces "name" and "message"; the server must check that email or phone is present.
 *   Respond with a 303 redirect to /contact?sent=1 on success; the island shows the success message.
 * Re-validate everything on the server; the client checks are a convenience only.
 * ─────────────────────────────────────────────────────────────────────────────────────────
 */
import { useEffect, useState, type SubmitEvent as FormSubmitEvent } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { services, site } from "@/config/site";
import { contactFields, contactSuccess, planEnquiries, serviceEnquiries } from "@/content/contact";
import {
  EMAIL_RE,
  ErrorSummary,
  Field,
  Honeypot,
  StatusRegion,
  SubmitButton,
  SuccessPanel,
  describedBy,
  inputClass,
  labelClass,
  textareaClass,
  looksLikeUrl,
  normaliseUrl,
  sendForm,
  useFormBasics,
  useTurnstile,
  TurnstileSlot,
  type Errors,
} from "./form-kit";

type Props = {
  endpoint?: string;
  /** PUBLIC_TURNSTILE_SITE_KEY; when absent no spam widget loads. */
  turnstileSiteKey?: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
};

const f = contactFields;

type Key = "name" | "email" | "phone" | "message" | "website";
const order: Key[] = ["name", "email", "phone", "message", "website"];
const labels: Record<Key, string> = {
  name: f.nameLabel,
  email: "Email",
  phone: "Phone",
  message: f.messageLabel,
  website: f.websiteLabel,
};
const idFor = (k: Key) => `contact-${k}`;

/** Read from config each render of the module, so a new service shows up as a chip with no change here. */
const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.shortTitle })),
  { value: "not-sure", label: f.notSure },
];

type Values = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  services: string[];
  message: string;
  fax_number: string;
};

const empty: Values = {
  name: "",
  business: "",
  email: "",
  phone: "",
  website: "",
  services: [],
  message: "",
  fax_number: "",
};

function validate(v: Values): Errors<Key> {
  const e: Errors<Key> = {};
  const email = v.email.trim();
  const phone = v.phone.trim();
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!email && !phone) e.email = "Enter an email or a phone number, so I can reply.";
  else if (email && !EMAIL_RE.test(email)) e.email = "Enter an email address like name@example.com.";
  if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number with area code.";
  if (!v.message.trim()) e.message = "Tell me a little about what you need.";
  if (v.website.trim() && !looksLikeUrl(v.website)) e.website = "Enter a web address like yourbusiness.ca, or leave it blank.";
  return e;
}

export default function ContactForm({ endpoint, turnstileSiteKey, submitLabel, successTitle, successBody }: Props) {
  const { hydrated, state, setState, attempts, setAttempts, sends, setSends, formRef, submitRef, retry } = useFormBasics();
  const turnstile = useTurnstile(turnstileSiteKey, "contact");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [moreOpen, setMoreOpen] = useState(false);
  const [messageHint, setMessageHint] = useState<string>(f.messageHint);

  // Presets from the address: a pricing card (?plan=care-plan) or a service page (?service=business-automations).
  const [plan, setPlan] = useState("");
  /** True once a plan came in the address, so its field stays shown even if the visitor clears it. */
  const [planFromUrl, setPlanFromUrl] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = planEnquiries[params.get("plan") ?? ""];
    const s = serviceEnquiries[params.get("service") ?? ""];
    const service = p?.service ?? s?.service;
    if (p) {
      setPlan(p.name);
      setPlanFromUrl(true);
    }
    if (s?.hint) setMessageHint(s.hint);
    if (!service) return;
    // Show what came in the address: the details open with the service ticked (and the package, if any).
    setMoreOpen(true);
    setValues((v) => ({
      ...v,
      services: v.services.includes(service) ? v.services : [...v.services, service],
      message: v.message || (p ? `I'd like to know more about the ${p.name}.` : ""),
    }));
  }, []);

  const set = <F extends keyof Values>(field: F, value: Values[F]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first attempt, keep errors in step with what the visitor types.
    if (attempts > 0) setErrors(validate(next));
  };

  const toggleService = (value: string, checked: boolean) =>
    set("services", checked ? [...values.services, value] : values.services.filter((s) => s !== value));

  async function onSubmit(e: FormSubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const found = validate(values);
    setErrors(found);
    setAttempts((n) => n + 1);
    if (Object.keys(found).length) {
      if (found.website) setMoreOpen(true);
      setState("idle");
      return;
    }
    setState("sending");
    setSends((n) => n + 1);
    const result = await sendForm(endpoint, {
      form: "contact",
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
      business: values.business.trim(),
      website: normaliseUrl(values.website),
      services: values.services,
      plan,
      fax_number: values.fax_number,
      turnstileToken: turnstile.token,
      page: window.location.pathname,
      submittedAt: new Date().toISOString(),
    });
    setState(result);
    turnstile.reset();
  }

  if (state === "sent")
    return (
      <SuccessPanel
        title={successTitle}
        body={`${successBody} ${site.responseTime}.`}
        nextHeading={contactSuccess.nextHeading}
        steps={contactSuccess.steps}
        link={contactSuccess.link}
      />
    );

  const input = (k: Key, hasHint = false) => ({
    id: idFor(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": describedBy(idFor(k), hasHint, !!errors[k]),
  });

  return (
    <form
      ref={formRef}
      method="post"
      action={endpoint}
      noValidate={hydrated}
      onSubmit={onSubmit}
      aria-busy={state === "sending" || undefined}
      className="relative"
    >
      <input type="hidden" name="form" value="contact" />

      <ErrorSummary errors={errors} order={order} labels={labels} focusKey={attempts} idFor={idFor} />

      <Field id={idFor("name")} label={f.nameLabel} required error={errors.name}>
        <Input
          {...input("name")}
          name="name"
          autoComplete="name"
          required
          className={inputClass}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      <fieldset className="mt-5" aria-describedby="contact-reach-hint">
        <legend className={cn(labelClass, "mb-0")}>
          {f.reachLegend}
          <span className="ml-1 font-normal text-ink-2">(required)</span>
        </legend>
        <p id="contact-reach-hint" className="mt-0.5 mb-2 text-sm text-ink-2">
          {f.reachHint}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={idFor("email")} label="Email" error={errors.email}>
            <Input
              {...input("email")}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              className={inputClass}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
          <Field id={idFor("phone")} label="Phone" error={errors.phone}>
            <Input
              {...input("phone")}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
          </Field>
        </div>
      </fieldset>

      <Field id={idFor("message")} label={f.messageLabel} required hint={messageHint} error={errors.message} className="mt-5">
        <textarea
          {...input("message", true)}
          name="message"
          rows={4}
          required
          className={cn(textareaClass, "min-h-28")}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </Field>


      <details className="fr-more mt-4" open={moreOpen} onToggle={(e) => setMoreOpen(e.currentTarget.open)}>
        <summary>
          <ChevronDown aria-hidden="true" className="fr-more-icon size-4 shrink-0" strokeWidth={2.25} />
          {f.more}
        </summary>
        <div className="grid gap-4 pt-2 pb-1 sm:grid-cols-2">
          {plan !== "" || planFromUrl ? (
            <Field id="contact-plan" label={f.planLabel} className="sm:col-span-2">
              <Input
                id="contact-plan"
                name="plan"
                className={inputClass}
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
              />
            </Field>
          ) : null}
          <fieldset className="mt-2 sm:col-span-2" aria-describedby="contact-services-hint">
            <legend className={cn(labelClass, "mb-0")}>
              {f.servicesLegend}
            </legend>
            <p id="contact-services-hint" className="mt-0.5 text-sm text-ink-2">
              {f.servicesHint}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {serviceOptions.map((o) => (
                <label key={o.value} className="fr-chip">
                  <input
                    type="checkbox"
                    name="services"
                    value={o.value}
                    checked={values.services.includes(o.value)}
                    onChange={(e) => toggleService(o.value, e.target.checked)}
                  />
                  <Plus aria-hidden="true" className="fr-chip-off size-4 shrink-0" strokeWidth={2} />
                  <Check aria-hidden="true" className="fr-chip-on size-4 shrink-0" strokeWidth={2.75} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Field id="contact-business" label={f.businessLabel}>
            <Input
              id="contact-business"
              name="business"
              autoComplete="organization"
              className={inputClass}
              value={values.business}
              onChange={(e) => set("business", e.target.value)}
            />
          </Field>
          <Field id={idFor("website")} label={f.websiteLabel} error={errors.website}>
            <Input
              {...input("website")}
              name="website"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="yourbusiness.ca"
              className={inputClass}
              value={values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </Field>
        </div>
      </details>

      <Honeypot value={values.fax_number} onChange={(v) => set("fax_number", v)} />

      <div className="mt-6 flex flex-col gap-4">
        <TurnstileSlot turnstile={turnstile} />
        <SubmitButton ref={submitRef} label={submitLabel} sending={state === "sending"} className="w-full sm:w-auto sm:self-start" />
      </div>

      <StatusRegion state={state} attempt={sends} onRetry={retry} />
    </form>
  );
}
