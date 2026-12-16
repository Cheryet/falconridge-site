/**
 * Shared form handling for the two Vercel Functions in /api (audit.ts, contact.ts).
 * Files under /api/_lib are not routes. No dependencies: Web-standard Request/Response and fetch only,
 * so the same code moves to a Cloudflare Pages Function if hosting ever changes.
 *
 * Flow for every submission:
 *   1. Accept JSON (the React islands) or urlencoded (the no-JS fallback).
 *   2. Honeypot filled  -> answer as if sent, and send nothing.
 *   3. Re-check every field on the server (the browser checks are a convenience only).
 *   4. Verify Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set.
 *   5. Email the enquiry through Resend, with reply-to set to the visitor's email when given.
 *   6. JSON callers get {ok:true}; no-JS callers get a 303 to <page>?sent=1.
 * Any failure returns a non-2xx status, so the form shows its "wasn't sent, reach us directly" note:
 * a lead is never dropped silently. Visitor data is never written to logs.
 *
 * Environment variables (set in the Vercel dashboard, never in the repo):
 *   RESEND_API_KEY        Resend API key
 *   FORM_TO_EMAIL         inbox that receives enquiries
 *   FORM_FROM_EMAIL       sender on a domain verified in Resend, e.g. "Falcon Ridge website <forms@falconridgemedia.ca>"
 *   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret (pairs with PUBLIC_TURNSTILE_SITE_KEY in the build)
 */

export type Fields = Record<string, string | string[]>;
export type Checked = { ok: true; subject: string; text: string; replyTo?: string } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v: string) => v.length <= 254 && EMAIL_RE.test(v);
export const str = (f: Fields, k: string, max: number): string => {
  const v = f[k];
  return (Array.isArray(v) ? (v[0] ?? "") : (v ?? "")).toString().trim().slice(0, max);
};
export const list = (f: Fields, k: string): string[] => {
  const v = f[k];
  return (Array.isArray(v) ? v : v ? [v] : []).map(String);
};

const env = (k: string) => (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env[k];

async function readFields(req: Request): Promise<{ fields: Fields; json: boolean } | null> {
  const type = req.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const body = (await req.json()) as Record<string, unknown>;
      const fields: Fields = {};
      for (const [k, v] of Object.entries(body ?? {})) {
        fields[k] = Array.isArray(v) ? v.map(String) : typeof v === "boolean" ? (v ? "yes" : "") : String(v ?? "");
      }
      return { fields, json: true };
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const fd = await req.formData();
      const fields: Fields = {};
      for (const k of new Set(fd.keys())) {
        const all = fd.getAll(k).map(String);
        fields[k] = all.length > 1 ? all : (all[0] ?? "");
      }
      return { fields, json: false };
    }
  } catch {
    return null;
  }
  return null;
}

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret) return true; // Not configured yet: the honeypot is the only spam check (see docs/launch.md).
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function sendEmail(c: Extract<Checked, { ok: true }>): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  const to = env("FORM_TO_EMAIL");
  const from = env("FORM_FROM_EMAIL");
  if (!key || !to || !from) {
    console.error("[forms] email not configured: set RESEND_API_KEY, FORM_TO_EMAIL and FORM_FROM_EMAIL");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: c.subject,
        text: c.text,
        ...(c.replyTo ? { reply_to: c.replyTo } : {}),
      }),
    });
    if (!res.ok) console.error(`[forms] Resend answered ${res.status}`);
    return res.ok;
  } catch {
    console.error("[forms] could not reach Resend");
    return false;
  }
}

/** Builds a POST handler for one form. `check` validates the fields and writes the email. */
export function formHandler(opts: { sentPath: string; check: (f: Fields) => Checked }) {
  return async function POST(req: Request): Promise<Response> {
    const parsed = await readFields(req);
    if (!parsed) return reply(false, 400, "Unsupported or unreadable submission.");
    const { fields, json } = parsed;

    const done = () =>
      json
        ? Response.json({ ok: true })
        : new Response(null, { status: 303, headers: { Location: `${opts.sentPath}?sent=1` } });

    // Honeypot: bots fill every field. Pretend it worked so they don't retry, and send nothing.
    if (str(fields, "fax_number", 200)) return done();

    const checked = opts.check(fields);
    if (!checked.ok) return reply(json, 400, checked.error);

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    const token = str(fields, "turnstileToken", 4096) || str(fields, "cf-turnstile-response", 4096);
    if (!(await verifyTurnstile(token, ip))) return reply(json, 403, "The spam check didn't pass. Please try again.");

    if (!(await sendEmail(checked))) return reply(json, 502, "We couldn't send this right now.");
    return done();
  };

  function reply(json: boolean, status: number, error: string) {
    return json
      ? Response.json({ ok: false, error }, { status })
      : new Response(`${error} Please go back and try again, or email us directly.`, {
          status,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
  }
}

/** Plain-text email body: one "Label: value" line per field, blanks shown as a dash. */
export const lines = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
