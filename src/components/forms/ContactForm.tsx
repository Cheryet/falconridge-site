/**
 * Contact form island (/contact). Render with client:idle (hydrated before the visitor reaches it, so the site's own validation always runs).
 * Two quick steps (brainstorm option M2, chosen by Corbin): 1 "What do you need?" (service chips and an optional
 * message), 2 "How do we reach you?" (name, email or phone, optional business details, Send).
 * Progressive enhancement: the server render (and any visit without JavaScript) shows both steps at once as one
 * ordinary form that posts natively. The step UI (Step 1 of 2, Next, Back) only appears once the island hydrates.
 * 21st.dev references: see form-kit.tsx; step pattern from the uiable questionnaire
 * (https://21st.dev/@uiable/components/questionnaire), rebuilt on our tokens with a plain text step line.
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
 *     "business": string,          // optional, "" if blank
 *     "website": string,           // optional, normalised to start with https:// when given
 *     "services": string[],        // optional; service slugs from src/config/site.ts, or "not-sure"
 *     "plan": string,              // plan name when the visitor came from a pricing card (?plan=), else ""
 *     "message": string,           // optional, "" if blank
 *     "fax_number": string,        // honeypot: must be "". If not empty, return 200 and drop it.
 *     "page": string,              // pathname the form was sent from
 *     "submittedAt": string        // ISO 8601, from the browser
 *     "turnstileToken": string,    // Cloudflare Turnstile token ("" when no site key); verified server-side
 *   }
 *   Respond 2xx (ideally {"ok": true}) on success, 4xx/5xx on failure. The island only checks res.ok.
 *   (The old "budget" field was removed on 2026-12-16 at Corbin's request; the endpoint should not expect it.)
 *
 * Without JavaScript (progressive enhancement): the same field names arrive as
 *   application/x-www-form-urlencoded (`services` repeated once per ticked chip; `website` not normalised).
 *   The browser only enforces "name"; the server must check that email or phone is present.
 *   Respond with a 303 redirect to /contact?sent=1 on success; the island shows the success message.
 * Re-validate everything on the server; the client checks are a convenience only.
 * ─────────────────────────────────────────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState, type SubmitEvent as FormSubmitEvent } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Plus } from "lucide-react";
import { planEnquiries } from "@/content/contact";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { services, site } from "@/config/site";
import { contactSteps, contactSuccess } from "@/content/contact";
import {
  EMAIL_RE,
  ErrorSummary,
  Field,
  Honeypot,
  StatusRegion,
  SubmitButton,
  SuccessPanel,
  describedBy,
  hintClass,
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

const { need, reach } = contactSteps;

type Key = "name" | "email" | "phone" | "website";
const order: Key[] = ["name", "email", "phone", "website"];
const labels: Record<Key, string> = {
  name: reach.nameLabel,
  email: "Email",
  phone: "Phone",
  website: reach.websiteLabel,
};
const idFor = (k: Key) => `contact-${k}`;

/** Read from config each render of the module, so a new service shows up as a chip with no change here. */
const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.shortTitle })),
  { value: "not-sure", label: need.notSure },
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
  if (!email && !phone) e.email = "Enter an email or a phone number, so we can reply.";
  else if (email && !EMAIL_RE.test(email)) e.email = "Enter an email address like name@example.com.";
  if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number with area code.";
  if (v.website.trim() && !looksLikeUrl(v.website)) e.website = "Enter a web address like yourbusiness.ca, or leave it blank.";
  return e;
}

type Step = 1 | 2;

export default function ContactForm({ endpoint, turnstileSiteKey, submitLabel, successTitle, successBody }: Props) {
  const { hydrated, state, setState, attempts, setAttempts, sends, setSends, formRef, submitRef, retry } = useFormBasics();
  const turnstile = useTurnstile(turnstileSiteKey, "contact");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [step, setStep] = useState<Step>(1);
  /** Direction of the last step change, for the fade and slide. Null until the visitor first moves. */
  const [dir, setDir] = useState<"fwd" | "back" | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const heading1 = useRef<HTMLHeadingElement>(null);
  const heading2 = useRef<HTMLHeadingElement>(null);

  // Arriving from a pricing card (/contact?plan=care-plan): tick that plan's service and start the message.
  const [plan, setPlan] = useState("");
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("plan") ?? "";
    const p = planEnquiries[key];
    if (!p) return;
    setPlan(p.name);
    setValues((v) => ({
      ...v,
      services: v.services.includes(p.service) ? v.services : [...v.services, p.service],
      message: v.message || `I'd like to know more about the ${p.name}.`,
    }));
  }, []);

  // After a step change, the new step's heading takes focus (it is read with its "Step n of 2" line via the live region).
  useEffect(() => {
    if (!dir) return;
    (step === 1 ? heading1 : heading2).current?.focus();
  }, [step, dir]);

  const set = <F extends keyof Values>(field: F, value: Values[F]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first attempt, keep errors in step with what the visitor types.
    if (attempts > 0) setErrors(validate(next));
  };

  const toggleService = (value: string, checked: boolean) =>
    set("services", checked ? [...values.services, value] : values.services.filter((s) => s !== value));

  const goTo = (s: Step) => {
    setDir(s === 2 ? "fwd" : "back");
    setStep(s);
  };

  async function onSubmit(e: FormSubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    // Enter in step 1 moves on rather than sending.
    if (step === 1) {
      goTo(2);
      return;
    }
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
      business: values.business.trim(),
      website: normaliseUrl(values.website),
      services: values.services,
      plan,
      message: values.message.trim(),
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

  /** Before hydration both steps show; after, only the current one. */
  const shows = (s: Step) => !hydrated || step === s;
  const stepAnim = dir ? (dir === "fwd" ? "fr-step-fwd" : "fr-step-back") : undefined;
  const stepLine = (s: Step) =>
    hydrated && <p className="mb-1 text-sm text-ink-2">Step {s} of 2</p>;
  const stepHeading = "w-fit font-display text-xl text-ink focus-visible:outline-offset-4";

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

      {/* ── Step 1: What do you need? ─────────────────────────────────────── */}
      <div hidden={!shows(1)} className={cn(hydrated && step === 1 && stepAnim)}>
        {stepLine(1)}
        <fieldset aria-describedby="contact-services-hint">
          <legend>
            <h3 ref={heading1} tabIndex={-1} className={stepHeading}>
              {need.heading}
            </h3>
          </legend>
          <p id="contact-services-hint" className="mt-1 text-[0.9375rem] text-ink-2">
            {need.hint}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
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

        <div className="mt-6">
          <label htmlFor="contact-message" className={labelClass}>
            {need.messageLabel}
            <span className="ml-1 font-normal text-ink-2">(optional)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            aria-describedby="contact-message-hint"
            className={cn(textareaClass, "min-h-28")}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
          <p id="contact-message-hint" className={cn(hintClass, "min-h-0")}>
            {need.messageHint}
          </p>
        </div>

        {hydrated && (
          <Button
            type="button"
            size="lg"
            className="mt-6 h-12 w-full px-7 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-auto"
            onClick={() => goTo(2)}
          >
            {need.next}
            <ArrowRight aria-hidden="true" data-icon="inline-end" className="size-4" strokeWidth={2} />
          </Button>
        )}
      </div>

      {/* ── Step 2: How do we reach you? ──────────────────────────────────── */}
      <div hidden={!shows(2)} className={cn(!hydrated && "mt-10", hydrated && step === 2 && stepAnim)}>
        {stepLine(2)}
        <h3 ref={heading2} tabIndex={-1} className={stepHeading}>
          {reach.heading}
        </h3>

        <div className="mt-4">
          <ErrorSummary errors={errors} order={order} labels={labels} focusKey={attempts} idFor={idFor} />
        </div>

        <Field id={idFor("name")} label={reach.nameLabel} required error={errors.name}>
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
          <legend className={cn(labelClass, "mb-0")}>{reach.reachLegend}</legend>
          <p id="contact-reach-hint" className="mt-0.5 mb-2 text-sm text-ink-2">
            {reach.reachHint}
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

        <details className="fr-more mt-4" open={moreOpen} onToggle={(e) => setMoreOpen(e.currentTarget.open)}>
          <summary>
            <ChevronDown aria-hidden="true" className="fr-more-icon size-4 shrink-0" strokeWidth={2.25} />
            {reach.more}
          </summary>
          <div className="grid gap-4 pt-2 pb-1 sm:grid-cols-2">
            <Field id="contact-business" label={reach.businessLabel}>
              <Input
                id="contact-business"
                name="business"
                autoComplete="organization"
                className={inputClass}
                value={values.business}
                onChange={(e) => set("business", e.target.value)}
              />
            </Field>
            <Field id={idFor("website")} label={reach.websiteLabel} error={errors.website}>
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
        {/* TODO(turnstile): render the Cloudflare Turnstile widget here once the backend exists. */}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <TurnstileSlot turnstile={turnstile} className="mt-6" />
          <SubmitButton ref={submitRef} label={submitLabel} sending={state === "sending"} className="w-full sm:w-auto" />
          {hydrated && (
            <button
              type="button"
              className="fr-back"
              onClick={() => goTo(1)}
            >
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
              {reach.back}
            </button>
          )}
        </div>
      </div>

      <StatusRegion
        state={state}
        attempt={sends}
        onRetry={retry}
        announce={dir ? `Step ${step} of 2` : undefined}
      />
    </form>
  );
}
