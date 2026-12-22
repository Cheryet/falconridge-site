/**
 * Shared form handling for the two Vercel Functions in /api (audit.ts, contact.ts).
 * Files under /api/_lib are not routes. Imports between these files keep the ".js" extension: Vercel runs each one
 * as an ES module, and Node can't resolve an import without it. No dependencies: Web-standard Request/Response and
 * fetch only, so the same code moves to a Cloudflare Pages Function if hosting ever changes.
 *
 * Flow for every submission:
 *   1. Only POST from this site: a cross-site Origin is refused (requests without an Origin still need Turnstile).
 *   2. Only JSON (the form script) or urlencoded (the no-JS fallback), at most MAX_BODY bytes.
 *   3. Only the fields the form has, each within its length limit. Anything else is a 400, never silently cut.
 *   4. Honeypot filled  -> answer as if sent, and send nothing.
 *   5. Re-check every field on the server (the browser checks are a convenience only).
 *   6. Verify Cloudflare Turnstile: success, the form's own action, and a hostname on the allowlist. Fails closed on
 *      Vercel (production and previews) when TURNSTILE_SECRET_KEY is missing; only local runs skip it.
 *   7. Email the enquiry through Resend as plain text, reply-to only a validated address. One retry on a network
 *      error or 5xx/429, with an idempotency key so the email can't arrive twice.
 *   8. JSON callers get {ok:true}; no-JS callers get a 303 to <page>?sent=1.
 * Any failure returns a non-2xx status with a generic message, so the form shows its "wasn't sent, reach me directly"
 * note with the phone number and email: a lead is never dropped silently. Visitor data is never written to logs.
 *
 * Rate limiting is a Vercel Firewall rule on /api/* (see docs/launch.md), not code: function instances share no memory.
 *
 * Environment variables (set in the Vercel dashboard, never in the repo):
 *   RESEND_API_KEY        Resend API key
 *   FORM_TO_EMAIL         inbox that receives enquiries
 *   FORM_FROM_EMAIL       sender on a domain verified in Resend, e.g. "Falcon Ridge website <forms@falconridgemedia.ca>"
 *   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret (pairs with PUBLIC_TURNSTILE_SITE_KEY in the build). Set it for
 *                         Production and Preview.
 *   TURNSTILE_HOSTNAMES   optional, comma-separated hostnames a token may come from. Default: the apex and www.
 *                         This project's own Vercel URLs are always added; localhost and 127.0.0.1 only off Vercel.
 */

export type Fields = Record<string, string | string[]>;
export type Checked = { ok: true; subject: string; text: string; replyTo?: string } | { ok: false; error: string };
/** Allowed fields and their maximum lengths. A number is a single value; `{ list, each }` is a repeated field. */
export type Schema = Record<string, number | { list: number; each: number }>;

/** Largest accepted request body. The longest real submission (a 5,000-character message) is well under it. */
export const MAX_BODY = 16_384;

/** Fields every form sends besides its own. */
export const COMMON_FIELDS: Schema = {
  form: 20, // "audit" or "contact"
  fax_number: 200, // honeypot
  turnstileToken: 2048,
  "cf-turnstile-response": 2048, // the no-JS fallback's name for the same token
  page: 200,
  submittedAt: 40,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v: string) => v.length <= 254 && EMAIL_RE.test(v);

/** Control characters, which have no place in a name, subject or address. */
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001f\u007f]/g;
/** In a message, keep line breaks and tabs; drop every other control character. */
// eslint-disable-next-line no-control-regex
const CONTROL_EXCEPT_LINES = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? (v[0] ?? "") : (v ?? "")).toString();

/** One-line value: trimmed, control characters (including line breaks) replaced by a space. */
export const str = (f: Fields, k: string): string => first(f[k]).replace(CONTROL, " ").trim();
/** Multi-line value (the message): line breaks kept, other control characters dropped. */
export const text = (f: Fields, k: string): string =>
  first(f[k]).replace(/\r\n?/g, "\n").replace(CONTROL_EXCEPT_LINES, "").trim();
export const list = (f: Fields, k: string): string[] => {
  const v = f[k];
  return (Array.isArray(v) ? v : v ? [v] : []).map((x) => String(x).replace(CONTROL, " ").trim());
};

const env = (k: string) => (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env[k];
const onVercel = () => env("VERCEL") === "1" || Boolean(env("VERCEL_ENV"));

type Parsed = { fields: Fields; json: boolean } | { error: 400 | 413 | 415 };

/** Reads the body as text (so its size is known), then parses it. Only JSON and urlencoded are accepted. */
async function readFields(req: Request): Promise<Parsed> {
  const type = (req.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  const json = type === "application/json";
  if (!json && type !== "application/x-www-form-urlencoded") return { error: 415 };
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY) return { error: 413 };
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { error: 400 };
  }
  if (new TextEncoder().encode(raw).length > MAX_BODY) return { error: 413 };
  const fields: Fields = {};
  try {
    if (json) {
      const body = JSON.parse(raw) as unknown;
      if (!body || typeof body !== "object" || Array.isArray(body)) return { error: 400 };
      for (const [k, v] of Object.entries(body)) {
        if (Array.isArray(v)) {
          if (!v.every((x) => typeof x === "string")) return { error: 400 };
          fields[k] = v as string[];
        } else if (typeof v === "string") fields[k] = v;
        else if (typeof v === "boolean") fields[k] = v ? "yes" : "";
        else if (v === null) fields[k] = "";
        else return { error: 400 }; // numbers and nested objects: no form sends them
      }
    } else {
      const params = new URLSearchParams(raw);
      for (const k of new Set(params.keys())) {
        const all = params.getAll(k);
        fields[k] = all.length > 1 ? all : (all[0] ?? "");
      }
    }
  } catch {
    return { error: 400 };
  }
  return { fields, json };
}

/** Every field must be in the schema and within its limit; repeated fields only where the schema allows a list. */
function fitsSchema(fields: Fields, schema: Schema): boolean {
  for (const [k, v] of Object.entries(fields)) {
    const rule = schema[k];
    if (rule === undefined) return false;
    if (typeof rule === "number") {
      if (Array.isArray(v) || v.length > rule) return false;
    } else {
      const items = Array.isArray(v) ? v : v ? [v] : [];
      if (items.length > rule.list || items.some((x) => x.length > rule.each)) return false;
    }
  }
  return true;
}

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const PRODUCTION_HOSTS = ["falconridgemedia.ca", "www.falconridgemedia.ca"];

/** Hostnames this site is served from. localhost is only accepted off Vercel (local runs). */
function siteHosts(): string[] {
  const set = env("TURNSTILE_HOSTNAMES");
  const hosts = set ? set.split(",") : [...PRODUCTION_HOSTS];
  // This project's own Vercel addresses (set by Vercel), so the .vercel.app site works before the domain is attached.
  for (const k of ["VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"]) hosts.push(env(k) ?? "");
  if (!onVercel()) hosts.push("localhost", "127.0.0.1");
  return hosts.map((h) => h.trim().toLowerCase()).filter(Boolean);
}

/** A browser always sends Origin on a POST. A different site's origin is refused; a missing one is left to Turnstile. */
function originAllowed(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return siteHosts().includes(new URL(origin).hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** Server-side Turnstile check. Fails closed: any doubt (timeout, bad status, wrong action or host) is a no. */
async function verifyTurnstile(token: string, action: string): Promise<boolean> {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret) {
    if (onVercel()) {
      console.error("[forms] TURNSTILE_SECRET_KEY is not set; rejecting submissions until it is");
      return false;
    }
    return true; // Local runs only: the honeypot is the only spam check.
  }
  if (!token) {
    console.warn("[forms] submission arrived without a Turnstile token");
    return false;
  }
  // No remoteip: a phone on mobile data can reach Cloudflare and Vercel from different addresses (IPv6 and IPv4).
  const body = new URLSearchParams({ secret, response: token });
  try {
    const res = await fetch(SITEVERIFY, { method: "POST", body, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) {
      console.error(`[forms] Turnstile siteverify answered ${res.status}`);
      return false;
    }
    const data = (await res.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };
    if (data.success !== true) {
      // Error codes only (e.g. timeout-or-duplicate for a reused token): never the token or any visitor data.
      console.warn(
        `[forms] Turnstile rejected the token: ${(data["error-codes"] ?? []).join(", ") || "no reason given"}`,
      );
      return false;
    }
    if (data.action !== action || !siteHosts().includes((data.hostname ?? "").toLowerCase())) {
      console.warn("[forms] Turnstile token came from the wrong form or hostname");
      return false;
    }
    return true;
  } catch {
    console.error("[forms] could not reach Turnstile siteverify");
    return false;
  }
}

/** Sends the email, retrying once on a network error, 429 or 5xx. The idempotency key stops a double delivery. */
async function sendEmail(c: Extract<Checked, { ok: true }>): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  const to = env("FORM_TO_EMAIL");
  const from = env("FORM_FROM_EMAIL");
  if (!key || !to || !from) {
    console.error("[forms] email not configured: set RESEND_API_KEY, FORM_TO_EMAIL and FORM_FROM_EMAIL");
    return false;
  }
  const idempotency = crypto.randomUUID();
  const body = JSON.stringify({
    from,
    to: [to],
    subject: c.subject,
    text: c.text,
    ...(c.replyTo ? { reply_to: c.replyTo } : {}),
  });
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": idempotency },
        body,
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) return true;
      console.error(`[forms] Resend answered ${res.status} (attempt ${attempt})`);
      if (res.status !== 429 && res.status < 500) return false;
    } catch {
      console.error(`[forms] could not reach Resend (attempt ${attempt})`);
    }
  }
  return false;
}

const GENERIC: Record<number, string> = {
  400: "Some details are missing or too long. Please check the form and try again.",
  403: "The spam check didn't pass. Please try again.",
  413: "That's more than the form can take. Please shorten your message.",
  415: "Unsupported submission.",
  502: "Your message couldn't be sent right now.",
};

/**
 * Builds a POST handler for one form. `fields` lists what the form may send (with COMMON_FIELDS); `check` validates
 * and writes the email. `action` must match the action the form renders Turnstile with (src/scripts/forms.ts).
 */
export function formHandler(opts: { sentPath: string; action: string; fields: Schema; check: (f: Fields) => Checked }) {
  const schema: Schema = { ...COMMON_FIELDS, ...opts.fields };
  return async function POST(req: Request): Promise<Response> {
    const wantsJson = (req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json");
    if (!originAllowed(req)) return reply(wantsJson, 403);
    const parsed = await readFields(req);
    if ("error" in parsed) return reply(wantsJson, parsed.error);
    const { fields, json } = parsed;
    if (!fitsSchema(fields, schema)) return reply(json, 400);

    const done = () =>
      json
        ? Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } })
        : new Response(null, {
            status: 303,
            headers: { Location: `${opts.sentPath}?sent=1`, "Cache-Control": "no-store" },
          });

    // Honeypot: bots fill every field. Pretend it worked so they don't retry, and send nothing.
    if (str(fields, "fax_number")) return done();

    const checked = opts.check(fields);
    if (!checked.ok) return reply(json, 400, checked.error);

    const token = str(fields, "turnstileToken") || str(fields, "cf-turnstile-response");
    if (!(await verifyTurnstile(token, opts.action))) return reply(json, 403);

    if (!(await sendEmail(checked))) return reply(json, 502);
    return done();
  };

  function reply(json: boolean, status: number, error = GENERIC[status] ?? GENERIC[400]) {
    const headers = { "Cache-Control": "no-store" };
    return json
      ? Response.json({ ok: false, error }, { status, headers })
      : new Response(`${error} Please go back and try again, or email or call me directly.`, {
          status,
          headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
        });
  }
}

/** Plain-text email body: one "Label: value" line per field, blanks shown as a dash. */
export const lines = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
