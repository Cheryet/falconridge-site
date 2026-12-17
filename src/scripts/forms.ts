/**
 * Enhances the two plain-HTML forms (components/forms/AuditForm.astro and ContactForm.astro). Replaced two React
 * islands (2026-12-17); the behaviour and accessibility pattern are the same (WCAG 2.2 AA, option M1):
 * - Before this runs, the browser's own validation works. Once it runs, the form switches to its own (novalidate).
 * - On a failed submit: each field gets aria-invalid and an inline error linked by aria-describedby, and an error
 *   summary with links to the fields takes focus. After the first attempt, errors update as the visitor types.
 * - Sending: the submit button keeps focus (aria-disabled, never `disabled`) and shows "Sending…"; the polite live
 *   region says "Sending your message…".
 * - Not connected (no endpoint) and failed (any non-2xx, a reply without {"ok": true}, a network error, a 15 s
 *   timeout): a note in the live region with the phone number and email; the failed note has "Try again".
 * - Success (and ?sent=1 after the no-JS fallback): the form is replaced by the success panel and its heading takes focus.
 * - Cloudflare Turnstile loads only when the form has a site key; the token is single-use, so it resets after each send.
 */

type Errors = Record<string, string>;
type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Loose check for "something that looks like a web address". People type "mybusiness.ca", not "https://...". */
const looksLikeUrl = (v: string) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v.trim());
/** Adds https:// when the visitor left it off. */
const normaliseUrl = (v: string) => {
  const s = v.trim();
  return !s ? "" : /^https?:\/\//i.test(s) ? s : `https://${s}`;
};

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

/** One form's rules: which fields it checks, in order, with their summary labels, and how to build the payload. */
type Spec = {
  order: { key: string; id: string; label: string }[];
  validate: (form: HTMLFormElement) => Errors;
  payload: (form: HTMLFormElement) => Record<string, unknown>;
  /** Runs once on start (presets, toggles). */
  setup?: (form: HTMLFormElement) => void;
  /** Runs when the errors are shown (e.g. open "More details" if a field inside it has an error). */
  onErrors?: (form: HTMLFormElement, errors: Errors) => void;
};

const val = (form: HTMLFormElement, name: string) => {
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
  return el && !el.disabled ? el.value.trim() : "";
};

const audit: Spec = {
  order: [
    { key: "business", id: "audit-business", label: "Business name" },
    { key: "website", id: "audit-website", label: "Website address" },
    { key: "email", id: "audit-email", label: "Email" },
  ],
  validate(form) {
    const e: Errors = {};
    const noWebsite = (form.querySelector("[data-no-website]") as HTMLInputElement).checked;
    if (!val(form, "business")) e.business = "Enter your business name.";
    if (!noWebsite) {
      const w = val(form, "website");
      if (!w) e.website = "Enter your website address, or tick “I don't have a website yet”.";
      else if (!looksLikeUrl(w)) e.website = "Enter a web address like yourbusiness.ca.";
    }
    const email = val(form, "email");
    if (!email) e.email = "Enter your email address so I can send your review.";
    else if (!EMAIL_RE.test(email)) e.email = "Enter an email address like name@example.com.";
    return e;
  },
  payload(form) {
    const noWebsite = (form.querySelector("[data-no-website]") as HTMLInputElement).checked;
    return {
      form: "free-audit",
      business: val(form, "business"),
      website: noWebsite ? "" : normaliseUrl(val(form, "website")),
      noWebsite,
      email: val(form, "email"),
      fax_number: (form.elements.namedItem("fax_number") as HTMLInputElement).value,
      page: location.pathname,
      query: location.search.slice(0, 300),
    };
  },
  setup(form) {
    const box = form.querySelector("[data-no-website]") as HTMLInputElement;
    const site = form.querySelector("#audit-website") as HTMLInputElement;
    const hint = form.querySelector("#audit-website-hint") as HTMLElement;
    const note = site.closest("div")?.querySelector("[data-required-note]") as HTMLElement | null;
    const sync = () => {
      site.disabled = box.checked;
      site.setAttribute("aria-required", String(!box.checked));
      hint.textContent = (box.checked ? site.dataset.hintOff : site.dataset.hintDefault) ?? "";
      if (note) note.hidden = box.checked;
    };
    box.addEventListener("change", sync);
    sync();
  },
};

const contact: Spec = {
  order: [
    { key: "name", id: "contact-name", label: "Your name" },
    { key: "email", id: "contact-email", label: "Email" },
    { key: "phone", id: "contact-phone", label: "Phone" },
    { key: "message", id: "contact-message", label: "What can I help with?" },
    { key: "website", id: "contact-website", label: "Current website" },
  ],
  validate(form) {
    const e: Errors = {};
    const email = val(form, "email");
    const phone = val(form, "phone");
    if (!val(form, "name")) e.name = "Enter your name.";
    if (!email && !phone) e.email = "Enter an email or a phone number, so I can reply.";
    else if (email && !EMAIL_RE.test(email)) e.email = "Enter an email address like name@example.com.";
    if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number with area code.";
    if (!val(form, "message")) e.message = "Tell me a little about what you need.";
    const website = val(form, "website");
    if (website && !looksLikeUrl(website)) e.website = "Enter a web address like yourbusiness.ca, or leave it blank.";
    return e;
  },
  payload(form) {
    return {
      form: "contact",
      name: val(form, "name"),
      email: val(form, "email"),
      phone: val(form, "phone"),
      message: val(form, "message"),
      business: val(form, "business"),
      website: normaliseUrl(val(form, "website")),
      services: [...form.querySelectorAll<HTMLInputElement>('input[name="services"]:checked')].map((c) => c.value),
      plan: val(form, "plan"),
      fax_number: (form.elements.namedItem("fax_number") as HTMLInputElement).value,
      page: location.pathname,
    };
  },
  setup(form) {
    // Presets from the address: a pricing card (?plan=care-plan) or a service page (?service=business-automations).
    const presets = JSON.parse(form.dataset.presets ?? "{}") as {
      plans: Record<string, { name: string; service: string }>;
      services: Record<string, { service: string; hint?: string }>;
    };
    const params = new URLSearchParams(location.search);
    const p = presets.plans?.[params.get("plan") ?? ""];
    const s = presets.services?.[params.get("service") ?? ""];
    const service = p?.service ?? s?.service;
    if (p) {
      const wrap = form.querySelector("[data-plan-field]") as HTMLElement;
      const input = form.querySelector("#contact-plan") as HTMLInputElement;
      wrap.hidden = false;
      input.disabled = false;
      input.value = p.name;
      const message = form.querySelector("#contact-message") as HTMLTextAreaElement;
      if (!message.value) message.value = `I'd like to know more about the ${p.name}.`;
    }
    if (s?.hint) {
      const hint = form.querySelector("#contact-message-hint");
      if (hint) hint.textContent = s.hint;
    }
    if (service) {
      const box = form.querySelector<HTMLInputElement>(`input[name="services"][value="${CSS.escape(service)}"]`);
      if (box) box.checked = true;
      (form.querySelector("[data-more]") as HTMLDetailsElement).open = true;
    }
  },
  onErrors(form, errors) {
    if (errors.website) (form.querySelector("[data-more]") as HTMLDetailsElement).open = true;
  },
};

const specs: Record<string, Spec> = { audit, contact };

function enhance(form: HTMLFormElement) {
  const spec = specs[form.dataset.form ?? ""];
  if (!spec) return;
  const root = form.closest("[data-form-root]") as HTMLElement;
  const success = root.querySelector("[data-success]") as HTMLElement;
  const summary = form.querySelector("[data-error-summary]") as HTMLElement;
  const submit = form.querySelector("[data-submit]") as HTMLButtonElement;
  const status = form.querySelector("[data-status]") as HTMLElement;
  const endpoint = form.dataset.endpoint ?? "";
  let attempts = 0;
  let sending = false;

  form.noValidate = true;
  spec.setup?.(form);

  // The form and the success panel share one grid cell (faq-forms.css), so the area keeps the form's height: the form
  // fades out, the panel rises in at the top, and nothing below it moves.
  const showSuccess = () => {
    root.toggleAttribute("data-done", true);
    form.inert = true;
    success.classList.remove("fr-waiting");
    success.querySelector<HTMLElement>("[data-success-title]")?.focus();
  };
  if (new URLSearchParams(location.search).get("sent") === "1") {
    showSuccess();
    return;
  }

  // Turnstile: rendered into the slot as soon as the script loads; the token arrives through the callback.
  let token = "";
  let widget: string | null = null;
  const slot = form.querySelector<HTMLElement>("[data-turnstile]");
  if (form.dataset.sitekey && slot) {
    loadTurnstile()
      .then(() => {
        if (!window.turnstile) return;
        widget = window.turnstile.render(slot, {
          sitekey: form.dataset.sitekey,
          action: form.dataset.turnstileAction,
          appearance: "interaction-only",
          callback: (t: string) => (token = t),
          "expired-callback": () => (token = ""),
          "error-callback": () => (token = ""),
        });
      })
      // If the script can't load, the server rejects the send and the form shows its failed note with direct contact details.
      .catch(() => {});
  }

  /** Shows one note in the live region (or none). Hidden first, then shown next frame, so a repeat is announced again. */
  const note = (name: "sending" | "not-connected" | "failed" | null) => {
    status.querySelectorAll<HTMLElement>("[data-note]").forEach((n) => (n.hidden = true));
    if (name) requestAnimationFrame(() => ((status.querySelector(`[data-note="${name}"]`) as HTMLElement).hidden = false));
  };

  const showErrors = (errors: Errors, moveFocus: boolean) => {
    for (const { key, id } of spec.order) {
      const control = document.getElementById(id) as HTMLInputElement | null;
      const msg = document.getElementById(`${id}-error`);
      if (!control || !msg) continue;
      const described = (control.getAttribute("aria-describedby") ?? "").split(" ").filter((x) => x && x !== msg.id);
      if (errors[key]) {
        control.setAttribute("aria-invalid", "true");
        (msg.querySelector("[data-error-text]") as HTMLElement).textContent = errors[key];
        msg.hidden = false;
        described.push(msg.id);
      } else {
        control.removeAttribute("aria-invalid");
        msg.hidden = true;
      }
      if (described.length) control.setAttribute("aria-describedby", described.join(" "));
      else control.removeAttribute("aria-describedby");
    }
    const keys = spec.order.filter((o) => errors[o.key]);
    summary.hidden = keys.length === 0;
    (summary.querySelector("[data-summary-title]") as HTMLElement).textContent =
      keys.length === 1 ? "There's 1 thing to fix before sending" : `There are ${keys.length} things to fix before sending`;
    const list = summary.querySelector("[data-summary-list]") as HTMLElement;
    list.replaceChildren(
      ...keys.map(({ key, id, label }) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${id}`;
        a.className = "text-link underline underline-offset-4 hover:no-underline";
        a.textContent = `${label}: ${errors[key]}`;
        a.addEventListener("click", (e) => {
          e.preventDefault();
          document.getElementById(id)?.focus();
        });
        li.append(a);
        return li;
      })
    );
    if (keys.length) spec.onErrors?.(form, errors);
    if (moveFocus && keys.length) {
      // Safari can focus without scrolling it into view (mobile audit M2), so scroll explicitly first.
      summary.scrollIntoView({ block: "start" });
      summary.focus({ preventScroll: true });
    }
  };

  // After the first attempt, keep the errors in step with what the visitor types (focus stays where it is).
  form.addEventListener("input", () => attempts > 0 && showErrors(spec.validate(form), false));
  form.addEventListener("change", () => attempts > 0 && showErrors(spec.validate(form), false));

  submit.addEventListener("click", (e) => {
    if (sending) e.preventDefault();
  });
  form.querySelector("[data-retry]")?.addEventListener("click", () => {
    submit.focus();
    form.requestSubmit();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    attempts++;
    const errors = spec.validate(form);
    showErrors(errors, true);
    if (Object.keys(errors).length) {
      note(null);
      return;
    }
    if (!endpoint) {
      note("not-connected");
      return;
    }
    sending = true;
    submit.setAttribute("aria-disabled", "true");
    submit.dataset.sending = "";
    form.setAttribute("aria-busy", "true");
    note("sending");

    let sent = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...spec.payload(form), turnstileToken: token, submittedAt: new Date().toISOString() }),
        signal: controller.signal,
      });
      // Success only when the server says so: a 2xx alone (a proxy page, a cached reply) is not enough.
      const data = res.ok ? ((await res.json().catch(() => null)) as { ok?: boolean } | null) : null;
      sent = data?.ok === true;
    } catch {
      sent = false;
    } finally {
      clearTimeout(timer);
    }

    sending = false;
    submit.removeAttribute("aria-disabled");
    delete submit.dataset.sending;
    form.removeAttribute("aria-busy");
    token = "";
    if (widget) window.turnstile?.reset(widget);
    if (sent) {
      note(null);
      showSuccess();
    } else note("failed");
  });
}

document.querySelectorAll<HTMLFormElement>("form[data-form]").forEach(enhance);

export {};
