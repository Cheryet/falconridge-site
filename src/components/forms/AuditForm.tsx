/**
 * Free website audit form island (/free-audit). Render with client:idle (hydrated before the visitor reaches it, so the site's own validation always runs).
 * 21st.dev references: see form-kit.tsx.
 *
 * ── Backend contract (implemented in api/; see docs/launch.md) ──────────────────────────
 * Endpoint: PUBLIC_FORM_ENDPOINT_AUDIT (passed in as `endpoint`).
 *
 * With JavaScript: POST, Content-Type: application/json, Accept: application/json
 *   {
 *     "form": "free-audit",
 *     "business": string,          // required
 *     "website": string,           // normalised to https://...; "" when noWebsite is true
 *     "noWebsite": boolean,        // true when "I don't have a website yet" is ticked
 *     "email": string,             // required
 *     "fax_number": string,        // honeypot: must be "". If not empty, return 200 and drop it.
 *     "page": string,              // pathname the form was sent from (outreach links may add ?ref=...)
 *     "query": string,             // location.search, so outreach tracking params like ?ref= survive
 *     "submittedAt": string        // ISO 8601, from the browser
 *     "turnstileToken": string,    // Cloudflare Turnstile token ("" when no site key); verified server-side
 *   }
 *   Respond 2xx (ideally {"ok": true}) on success, 4xx/5xx on failure. The island only checks res.ok.
 *
 * Without JavaScript (progressive enhancement): the same names arrive as
 *   application/x-www-form-urlencoded; `noWebsite` is "yes" when ticked and absent otherwise.
 *   Respond with a 303 redirect to /free-audit?sent=1 on success; the island shows the success message.
 * Re-validate everything on the server; the client checks are a convenience only.
 * ─────────────────────────────────────────────────────────────────────────────────────────
 */
import { useState, type SubmitEvent as FormSubmitEvent } from "react";
import { Input } from "@/components/ui/input";
import { site } from "@/config/site";
import { auditSuccess } from "@/content/free-audit";
import {
  EMAIL_RE,
  ErrorSummary,
  Field,
  Honeypot,
  StatusRegion,
  SubmitButton,
  SuccessPanel,
  checkboxClass,
  describedBy,
  inputClass,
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
  privacyNote: string;
};

type Key = "business" | "website" | "email";
const order: Key[] = ["business", "website", "email"];
const labels: Record<Key, string> = { business: "Business name", website: "Website address", email: "Email" };
const idFor = (k: Key) => `audit-${k}`;

type Values = { business: string; website: string; noWebsite: boolean; email: string; fax_number: string };
const empty: Values = { business: "", website: "", noWebsite: false, email: "", fax_number: "" };

function validate(v: Values): Errors<Key> {
  const e: Errors<Key> = {};
  if (!v.business.trim()) e.business = "Enter your business name.";
  if (!v.noWebsite) {
    if (!v.website.trim()) e.website = "Enter your website address, or tick “I don't have a website yet”.";
    else if (!looksLikeUrl(v.website)) e.website = "Enter a web address like yourbusiness.ca.";
  }
  if (!v.email.trim()) e.email = "Enter your email address so we can send your review.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  return e;
}

export default function AuditForm({ endpoint, turnstileSiteKey, submitLabel, successTitle, successBody, privacyNote }: Props) {
  const { hydrated, state, setState, attempts, setAttempts, sends, setSends, formRef, submitRef, retry } = useFormBasics();
  const turnstile = useTurnstile(turnstileSiteKey, "audit");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});

  const set = <F extends keyof Values>(field: F, value: Values[F]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempts > 0) setErrors(validate(next));
  };

  async function onSubmit(e: FormSubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const found = validate(values);
    setErrors(found);
    setAttempts((n) => n + 1);
    if (Object.keys(found).length) {
      setState("idle");
      return;
    }
    setState("sending");
    setSends((n) => n + 1);
    const result = await sendForm(endpoint, {
      form: "free-audit",
      business: values.business.trim(),
      website: values.noWebsite ? "" : normaliseUrl(values.website),
      noWebsite: values.noWebsite,
      email: values.email.trim(),
      fax_number: values.fax_number,
      turnstileToken: turnstile.token,
      page: window.location.pathname,
      query: window.location.search,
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
        nextHeading={auditSuccess.nextHeading}
        steps={auditSuccess.steps}
        link={auditSuccess.link}
      />
    );

  const aria = (k: Key, hasHint = false) => ({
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
      <input type="hidden" name="form" value="free-audit" />
      <ErrorSummary errors={errors} order={order} labels={labels} focusKey={attempts} idFor={idFor} />

      <div className="grid gap-6">
        <Field id={idFor("business")} label="Business name" required error={errors.business}>
          <Input
            {...aria("business")}
            name="business"
            autoComplete="organization"
            required
            className={inputClass}
            value={values.business}
            onChange={(e) => set("business", e.target.value)}
          />
        </Field>

        <div>
          <Field
            id={idFor("website")}
            label="Website address"
            required={!values.noWebsite}
            hint={values.noWebsite ? "Not needed. You said you don’t have one yet." : "For example yourbusiness.ca"}
            error={errors.website}
          >
            <Input
              {...aria("website", true)}
              name="website"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              // Not natively `required`: without JS the "no website" box can't switch it off. Server re-checks.
              aria-required={!values.noWebsite}
              disabled={values.noWebsite}
              className={inputClass}
              value={values.noWebsite ? "" : values.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </Field>
          <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 text-base text-ink">
            <input
              type="checkbox"
              name="noWebsite"
              value="yes"
              className={checkboxClass}
              checked={values.noWebsite}
              onChange={(e) => set("noWebsite", e.target.checked)}
            />
            <span>I don’t have a website yet</span>
          </label>
        </div>

        <Field id={idFor("email")} label="Email" required hint="Where we’ll send your review." error={errors.email}>
          <Input
            {...aria("email", true)}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            required
            className={inputClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
      </div>

      <Honeypot value={values.fax_number} onChange={(v) => set("fax_number", v)} />
      {/* TODO(turnstile): render the Cloudflare Turnstile widget here once the backend exists. */}

      <TurnstileSlot turnstile={turnstile} className="mt-6" />
      <SubmitButton ref={submitRef} label={submitLabel} sending={state === "sending"} className="mt-8 w-full" />
      <p className="mt-3 text-sm text-ink-2">{privacyNote}</p>
      <StatusRegion state={state} attempt={sends} onRetry={retry} />
    </form>
  );
}
