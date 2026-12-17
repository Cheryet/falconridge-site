/**
 * Shared pieces for the Contact and Free audit form islands.
 *
 * 21st.dev references (structure only, rebuilt on our tokens):
 * - https://21st.dev/community/sites?site=buttondown.com&section=05-section
 *   (two-column field rows in a soft card, "(if you have one)" hints in the label, full-width submit)
 * - https://21st.dev/@kevingirelli/components/contact-form
 *   (form card beside contact details and a response-time promise)
 *
 * Accessibility pattern (WCAG 2.2 AA):
 * - Every control has a visible <label>. Required fields say "(required)" in text, not just colour.
 * - Inline errors are linked with aria-describedby and the control gets aria-invalid.
 * - On a failed submit, an error summary with links to each field receives focus.
 * - Every outcome is shown and announced once (option M1):
 *     validation errors: focus moves to the error summary (no live region, so it is read once);
 *     sending: the submit button keeps focus (aria-disabled, never `disabled`) and shows a spinner and "Sending…";
 *       the polite live region says "Sending your message…";
 *     not connected (no endpoint yet) and failed (server error, network error, timeout): a note in the polite live
 *       region, with other ways to reach us; the failed note also has a "Try again" button;
 *     success: the form is replaced by SuccessPanel and its heading takes focus (no role="status", so no double read).
 * - Server-rendered without `noValidate`, so the browser's own validation works before hydration;
 *   the island switches to its own validation once it hydrates.
 */
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Check, CircleAlert, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site, isTBD } from "@/config/site";

export type Errors<K extends string> = Partial<Record<K, string>>;
export type SendState = "idle" | "sending" | "sent" | "failed" | "not-connected";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Loose check for "something that looks like a web address". People type "mybusiness.ca", not "https://...". */
export function looksLikeUrl(v: string): boolean {
  const s = v.trim();
  return /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(s);
}

/** Adds https:// when the visitor left it off. */
export function normaliseUrl(v: string): string {
  const s = v.trim();
  if (!s) return "";
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
}

/** Visible TBD marker, same look as components/Tbd.astro (which can't be used inside React). */
export function TbdMark({ children }: { children: ReactNode }) {
  return (
    <span data-tbd className="rounded-sm border border-dashed border-destructive px-1.5 py-0.5 text-sm text-destructive [box-decoration-break:clone]">
      [TBD: {children}]
    </span>
  );
}

/** Off-screen honeypot. Real people never see or fill it; the backend drops any submission where it has a value. */
export const HONEYPOT_NAME = "fax_number";
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={HONEYPOT_NAME}>Leave this field empty</label>
      <input
        id={HONEYPOT_NAME}
        name={HONEYPOT_NAME}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/** ids for aria-describedby: hint first, then error. */
export function describedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  const ids = [hasHint && `${id}-hint`, hasError && `${id}-error`].filter(Boolean).join(" ");
  return ids || undefined;
}

type FieldProps = {
  id: string;
  label: ReactNode;
  required?: boolean;
  optionalNote?: string;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label + control + hint + inline error. The control itself must set id, aria-describedby and aria-invalid. */
export function Field({ id, label, required, optionalNote, hint, error, className, children }: FieldProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ml-1 font-normal text-ink-2">(required)</span>}
        {optionalNote && <span className="ml-1 font-normal text-ink-2">({optionalNote})</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className={hintClass}>
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="fr-msg mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-error">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
      <span>
        <span className="sr-only">Error: </span>
        {error}
      </span>
    </p>
  );
}

/** A plain bordered note with a lucide icon beside its heading line. Used by the error summary and status notes. */
const noteClass = "rounded-lg border p-5 text-[0.9375rem]";

/** Focused after a failed submit. Links jump to and focus the field. */
export function ErrorSummary<K extends string>({
  errors,
  order,
  labels,
  focusKey,
  idFor,
}: {
  errors: Errors<K>;
  order: K[];
  labels: Record<K, string>;
  /** Changes on every failed submit so focus moves again. */
  focusKey: number;
  idFor: (k: K) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const keys = order.filter((k) => errors[k]);
  useEffect(() => {
    if (focusKey > 0 && keys.length) {
      // Safari can focus the summary without scrolling it into view (mobile audit M2), so scroll explicitly first.
      // scroll-padding-top on <html> keeps it clear of the sticky header.
      ref.current?.scrollIntoView({ block: "start" });
      ref.current?.focus({ preventScroll: true });
    }
    // Only a new submit attempt should move focus, not every keystroke that changes the error list.
  }, [focusKey]);
  if (!keys.length) return null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      aria-labelledby="form-error-summary-title"
      className={cn(noteClass, "mb-8 flex items-start gap-3 border-error bg-card focus-visible:outline-offset-4")}
    >
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-error" strokeWidth={2} />
      <div className="min-w-0">
        <h3 id="form-error-summary-title" className="font-body text-base font-semibold tracking-normal text-ink">
          {keys.length === 1 ? "There's 1 thing to fix before sending" : `There are ${keys.length} things to fix before sending`}
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {keys.map((k) => (
            <li key={k}>
              <a
                href={`#${idFor(k)}`}
                className="text-link underline underline-offset-4 hover:no-underline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(idFor(k))?.focus();
                }}
              >
                {labels[k]}: {errors[k]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const linkClass = "font-semibold text-link underline underline-offset-4 hover:no-underline";

/** Other ways to reach us, from config. Shows TBD markers until Corbin fills them in. */
export function DirectContact() {
  return (
    <ul className="mt-2 space-y-1">
      <li>
        Email:{" "}
        {isTBD(site.email) ? (
          <TbdMark>email</TbdMark>
        ) : (
          <a className={linkClass} href={`mailto:${site.email}`}>
            {site.email}
          </a>
        )}
      </li>
      <li>
        Phone:{" "}
        {isTBD(site.phone) ? (
          <TbdMark>phone</TbdMark>
        ) : (
          <a className={linkClass} href={`tel:${site.phoneHref}`}>
            {site.phone}
          </a>
        )}
      </li>
    </ul>
  );
}

/**
 * The polite live region under the submit button. Always in the DOM so screen readers pick up changes.
 * "sent" is not shown here: the form is replaced by a SuccessPanel instead.
 * `attempt` re-keys the notes so a second identical failure is announced again.
 * `announce` (Contact's two steps) is read while idle, so a step change is announced once.
 */
export function StatusRegion({
  state,
  attempt,
  onRetry,
  announce,
}: {
  state: SendState;
  attempt: number;
  onRetry: () => void;
  /** Optional short note read while idle, e.g. "Step 2 of 2" when a multi-step form changes step. */
  announce?: string;
}) {
  return (
    <div role="status" aria-live="polite">
      {state === "idle" && announce && <p className="sr-only">{announce}</p>}
      {state === "sending" && <p className="sr-only">Sending your message…</p>}
      {state === "not-connected" && (
        <div key={`nc-${attempt}`} className={cn(noteClass, "fr-note mt-6 flex items-start gap-3 border-rule bg-paper-2")}>
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={2} />
          <div className="min-w-0">
            <p className="font-semibold text-ink">Online sending isn’t connected yet, so this wasn’t sent.</p>
            <p className="mt-1 text-ink-2">
              Sorry about that. Your details are still in the form if you’d like to copy them. Please reach me directly:
            </p>
            <DirectContact />
          </div>
        </div>
      )}
      {state === "failed" && (
        <div key={`f-${attempt}`} className={cn(noteClass, "fr-note mt-6 flex items-start gap-3 border-error bg-card")}>
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-error" strokeWidth={2} />
          <div className="min-w-0">
            <p className="font-semibold text-ink">Something went wrong, so this wasn’t sent.</p>
            <p className="mt-1 text-ink-2">
              Your details are still in the form. Check your connection and try again, or reach me directly:
            </p>
            <DirectContact />
            <Button
              type="button"
              variant="outline"
              size="default"
              className="mt-4 border-ink-2 bg-card transition-[background-color,border-color] duration-(--dur-micro) ease-(--ease-out) hover:border-ink hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              onClick={onRetry}
            >
              Try again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Submit with a locked width: both labels share one grid cell and the idle one is hidden, so "Sending…" never moves
 * anything. While sending it is aria-disabled, never `disabled`, so keyboard focus stays on it; the forms' onSubmit
 * ignores a second submit, and a click is swallowed here too.
 */
export function SubmitButton({
  label,
  sending,
  className,
  ref,
}: {
  label: string;
  sending: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}) {
  return (
    <Button
      ref={ref}
      type="submit"
      size="lg"
      aria-disabled={sending || undefined}
      data-sending={sending || undefined}
      onClick={(e) => {
        if (sending) e.preventDefault();
      }}
      className={cn(submitClass, className)}
    >
      <span className="grid">
        <span className={cn("col-start-1 row-start-1", sending && "invisible")}>{label}</span>
        <span className={cn("col-start-1 row-start-1 flex items-center justify-center gap-2", !sending && "invisible")}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="fr-spinner size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 3a9 9 0 1 0 9 9" />
          </svg>
          Sending…
        </span>
      </span>
    </Button>
  );
}

export type NextStep = { title: string; body: string };

/**
 * Replaces the form after a successful send. Rises in; the heading takes focus so the change is announced once.
 * The reply time and the steps come from config and content, never from here.
 */
export function SuccessPanel({
  title,
  body,
  nextHeading,
  steps,
  link,
}: {
  title: string;
  body: string;
  nextHeading: string;
  steps: NextStep[];
  link: { label: string; href: string };
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div className="fr-success rounded-lg border border-rule bg-card p-6 text-ink sm:p-8">
      <span className="grid size-10 place-items-center rounded-full bg-paper-3 text-gold-ink" aria-hidden="true">
        <Check className="size-5" strokeWidth={2.5} />
      </span>
      <h3 ref={ref} tabIndex={-1} className="mt-5 text-xl text-ink focus-visible:outline-offset-4">
        {title}
      </h3>
      <p className="mt-2 text-[1.0625rem] text-ink-2">{body}</p>

      <h4 className="mt-8 font-body text-base font-semibold tracking-normal text-ink">{nextHeading}</h4>
      <ol className="mt-3 border-t border-rule [counter-reset:next]">
        {steps.map((s) => (
          <li
            key={s.title}
            className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 border-b border-rule py-4 [counter-increment:next] before:text-[0.9375rem] before:font-semibold before:text-ink-2 before:tabular-nums before:content-[counter(next)]"
          >
            <span className="min-w-0">
              <span className="block font-semibold text-ink">{s.title}</span>
              <span className="mt-1 block text-[0.9375rem] leading-6 text-ink-2">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-6">
        <a href={link.href} className={cn(linkClass, "inline-flex min-h-11 items-center")}>
          {link.label}
        </a>
      </p>
    </div>
  );
}

/**
 * POSTs JSON to the endpoint. Returns the resulting state.
 * No endpoint configured => "not-connected" (never pretend it sent).
 * Any non-2xx response, network error or 15 s timeout => "failed".
 * Spam check: forms add `turnstileToken` (see useTurnstile below); api/_lib/forms.ts verifies it before sending.
 */
export async function sendForm(endpoint: string | undefined, payload: Record<string, unknown>): Promise<SendState> {
  if (!endpoint) return "not-connected";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Small hook for both forms: hydration flag (to switch off native validation),
 * submit counter (moves focus to the error summary), send counter (re-announces a repeated outcome),
 * and the "?sent=1" redirect a non-JS POST can land on.
 */
export function useFormBasics() {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<SendState>("idle");
  const [attempts, setAttempts] = useState(0);
  const [sends, setSends] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setHydrated(true);
    if (new URLSearchParams(window.location.search).get("sent") === "1") setState("sent");
  }, []);
  /** "Try again" in the failed note: focus returns to the submit button (the note is about to go) and the form resubmits. */
  const retry = () => {
    submitRef.current?.focus();
    formRef.current?.requestSubmit();
  };
  return { hydrated, state, setState, attempts, setAttempts, sends, setSends, formRef, submitRef, retry };
}

/**
 * The field states (option M1). Colour, outline and an inset shadow only, so nothing shifts:
 * default: a 1px ink-2 edge (7.5:1); hover: the edge goes to ink; focus: an outside 2px focus ring, offset 2px, that
 * appears instantly (outline is not transitioned); error: a red edge doubled by a 1px inset shadow, with the icon and
 * message under the field; error + focus: the red edge stays and the navy ring sits outside it; disabled: paper-2 with
 * a rule edge and ink-2 text. `bg-none` clears the [data-slot] picture-slot gradient from base.css.
 */
const fieldBase =
  "rounded-lg border border-ink-2 bg-card bg-none text-base text-ink shadow-none outline-2 outline-offset-2 outline-transparent transition-[border-color,box-shadow] duration-(--dur-micro) ease-(--ease-out) placeholder:text-ink-3 [@media(hover:hover)]:hover:border-ink focus-visible:border-ink focus-visible:outline-focus focus-visible:ring-0 aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--color-error)] aria-invalid:ring-0 [@media(hover:hover)]:aria-invalid:hover:border-error focus-visible:aria-invalid:border-error disabled:cursor-not-allowed disabled:border-rule disabled:bg-paper-2 disabled:text-ink-2 disabled:opacity-100";
export const inputClass = `h-12 px-4 ${fieldBase}`;
export const textareaClass = `block w-full min-h-40 resize-y px-4 py-3 leading-6 ${fieldBase}`;
export const labelClass = "mb-2 block font-body text-[0.9375rem] leading-snug font-semibold text-ink";
export const hintClass = "mt-1.5 min-h-[1lh] text-sm text-ink-2";
export const checkboxClass = "mt-0.5 size-5 shrink-0 accent-[var(--color-signal)]";
/** Navy primary, width locked, no opacity fade while sending so the label keeps its contrast. */
export const submitClass =
  "h-12 min-w-[13rem] bg-none px-7 text-base transition-[background-color] duration-(--dur-micro) ease-(--ease-out) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-disabled:cursor-progress aria-disabled:bg-primary-hover aria-disabled:opacity-100";

/* ── Cloudflare Turnstile (spam check) ─────────────────────────────────────────────────────
 * Only active when PUBLIC_TURNSTILE_SITE_KEY is set at build time; with no key nothing loads.
 * "interaction-only": most visitors never see a widget; a box appears only when Cloudflare wants a click.
 * The token goes in the payload as `turnstileToken`; the server (api/_lib/forms.ts) verifies it with
 * TURNSTILE_SECRET_KEY before sending any email. A token is single-use, so reset() runs after every send.
 */
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}
let turnstileScript: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      turnstileScript = null;
      reject(new Error("turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return turnstileScript;
}

/** `action` names the form (letters, digits, - and _); the server checks the token carries the same one. */
export function useTurnstile(siteKey: string | undefined, action: string) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);
  const [token, setToken] = useState("");
  useEffect(() => {
    if (!siteKey || !ref.current) return;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return;
        id.current = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          action,
          appearance: "interaction-only",
          callback: (t: string) => setToken(t),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      // If the script can't load, the server rejects the send and the form shows its failed note with direct contact details.
      .catch(() => {});
    return () => {
      cancelled = true;
      if (id.current) window.turnstile?.remove(id.current);
      id.current = null;
    };
  }, [siteKey, action]);
  const reset = () => {
    if (id.current) window.turnstile?.reset(id.current);
    setToken("");
  };
  return { ref, token, reset, enabled: !!siteKey };
}

/** Where the Turnstile box appears when Cloudflare needs a click. Renders nothing without a site key. */
export function TurnstileSlot({ turnstile, className }: { turnstile: ReturnType<typeof useTurnstile>; className?: string }) {
  if (!turnstile.enabled) return null;
  return <div ref={turnstile.ref} className={className} />;
}
