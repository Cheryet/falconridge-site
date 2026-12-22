/**
 * Endpoint tests for /api/contact and /api/audit, with Turnstile and Resend mocked (no network, no real email).
 * Run with `npm test` (Node 24: TypeScript files load directly; the hook maps the functions' ".js" imports to ".ts").
 */
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (err) {
      if (specifier.endsWith(".js")) return next(specifier.slice(0, -3) + ".ts", context);
      throw err;
    }
  },
});

const { POST: contact } = await import("../api/contact.ts");
const { POST: audit } = await import("../api/audit.ts");

const ORIGIN = "https://falconridgemedia.ca";
const realFetch = globalThis.fetch;
let sent; // emails Resend was asked to send
let resendStatus; // array of statuses to answer, in order (default 200)
let usedTokens;
let logs;
const realConsole = { error: console.error, warn: console.warn, log: console.log };

beforeEach(() => {
  sent = [];
  resendStatus = [];
  usedTokens = new Set();
  logs = [];
  Object.assign(process.env, {
    VERCEL: "1",
    VERCEL_ENV: "production",
    TURNSTILE_SECRET_KEY: "test-secret",
    RESEND_API_KEY: "test-key",
    FORM_TO_EMAIL: "inbox@example.test",
    FORM_FROM_EMAIL: "Website <forms@example.test>",
  });
  for (const k of ["error", "warn", "log"]) console[k] = (...a) => logs.push(a.join(" "));
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("turnstile")) {
      const t = new URLSearchParams(init.body).get("response");
      // Like Cloudflare: a token works once, then answers timeout-or-duplicate.
      if (usedTokens.has(t)) return Response.json({ success: false, "error-codes": ["timeout-or-duplicate"] });
      usedTokens.add(t);
      // Test tokens read "action@hostname#counter".
      const [action, hostname] = t.split("#")[0].split("@");
      return Response.json({ success: true, action, hostname });
    }
    if (String(url).includes("resend")) {
      const status = resendStatus.shift() ?? 200;
      if (status === 200) sent.push({ headers: init.headers, body: JSON.parse(init.body) });
      return new Response(status === 200 ? '{"id":"x"}' : "{}", { status });
    }
    throw new Error("unexpected fetch " + url);
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
  Object.assign(console, realConsole);
  for (const k of [
    "VERCEL",
    "VERCEL_ENV",
    "TURNSTILE_SECRET_KEY",
    "RESEND_API_KEY",
    "FORM_TO_EMAIL",
    "FORM_FROM_EMAIL",
  ])
    delete process.env[k];
});

let n = 0;
/** A unique test token that the mock reads as action@hostname. */
const freshToken = (action = "contact") => `${action}@falconridgemedia.ca#${++n}`;
const contactBody = (extra = {}) => ({
  form: "contact",
  name: "Sam Test",
  email: "sam@example.test",
  phone: "",
  message: "Hello, I need a website.",
  services: ["web-design"],
  plan: "",
  fax_number: "",
  turnstileToken: freshToken(),
  page: "/contact",
  submittedAt: "2026-12-17T00:00:00Z",
  ...extra,
});

function post(handler, body, { type = "application/json", origin = ORIGIN, raw } = {}) {
  const headers = { "content-type": type };
  if (origin) headers.origin = origin;
  return handler(
    new Request("https://falconridgemedia.ca/api/x", {
      method: "POST",
      headers,
      body: raw ?? (type === "application/json" ? JSON.stringify(body) : body),
    }),
  );
}

test("valid contact submission sends one plain-text email and answers ok", async () => {
  const res = await post(contact, contactBody({ turnstileToken: freshToken() }));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].body.reply_to, "sam@example.test");
  assert.match(sent[0].body.text, /Message: Hello, I need a website\./);
  assert.equal(sent[0].body.html, undefined, "never an HTML email");
});

test("valid audit submission (urlencoded, the no-JS fallback) redirects to ?sent=1", async () => {
  const body = new URLSearchParams({
    form: "audit",
    business: "Test Co",
    website: "example.ca",
    email: "a@example.test",
    "cf-turnstile-response": freshToken("audit"),
  });
  const res = await post(audit, body.toString(), { type: "application/x-www-form-urlencoded" });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("location"), "/free-audit?sent=1");
  assert.equal(sent.length, 1);
});

test("missing Turnstile token is refused and nothing is sent", async () => {
  const res = await post(contact, contactBody({ turnstileToken: "" }));
  assert.equal(res.status, 403);
  assert.equal((await res.json()).ok, false);
  assert.equal(sent.length, 0);
});

test("a reused Turnstile token is refused the second time", async () => {
  const t = freshToken();
  assert.equal((await post(contact, contactBody({ turnstileToken: t }))).status, 200);
  const again = await post(contact, contactBody({ turnstileToken: t }));
  assert.equal(again.status, 403);
  assert.equal(sent.length, 1);
});

test("a token from another form or hostname is refused", async () => {
  assert.equal((await post(contact, contactBody({ turnstileToken: freshToken("audit") }))).status, 403);
  assert.equal((await post(contact, contactBody({ turnstileToken: `contact@evil.example#${++n}` }))).status, 403);
  assert.equal(sent.length, 0);
});

test("without a Turnstile secret on Vercel (production or preview), submissions fail closed", async () => {
  delete process.env.TURNSTILE_SECRET_KEY;
  process.env.VERCEL_ENV = "preview";
  const res = await post(contact, contactBody({ turnstileToken: freshToken() }));
  assert.equal(res.status, 403);
  assert.equal(sent.length, 0);
});

test("oversized fields are rejected, not cut short", async () => {
  const res = await post(contact, contactBody({ name: "x".repeat(121), turnstileToken: freshToken() }));
  assert.equal(res.status, 400);
  const longMessage = await post(contact, contactBody({ message: "x".repeat(5001), turnstileToken: freshToken() }));
  assert.equal(longMessage.status, 400);
  assert.equal(sent.length, 0);
});

test("a request over 16 KB is rejected with 413", async () => {
  const res = await post(contact, contactBody({ message: "x".repeat(17_000), turnstileToken: freshToken() }));
  assert.equal(res.status, 413);
  assert.equal(sent.length, 0);
});

test("unknown fields, wrong types and unsupported content types are rejected", async () => {
  assert.equal((await post(contact, contactBody({ admin: "1", turnstileToken: freshToken() }))).status, 400);
  assert.equal((await post(contact, contactBody({ name: { x: 1 }, turnstileToken: freshToken() }))).status, 400);
  assert.equal((await post(contact, null, { type: "text/plain", raw: "hello" })).status, 415);
  assert.equal((await post(contact, null, { type: "multipart/form-data; boundary=x", raw: "--x--" })).status, 415);
  assert.equal((await post(contact, null, { raw: "{not json" })).status, 400);
  assert.equal(sent.length, 0);
});

test("a cross-site Origin is refused", async () => {
  const res = await post(contact, contactBody({ turnstileToken: freshToken() }), { origin: "https://evil.example" });
  assert.equal(res.status, 403);
  assert.equal(sent.length, 0);
});

test("HTML in fields stays plain text, and line breaks can't reach the subject", async () => {
  const res = await post(
    contact,
    contactBody({
      name: "<b>Sam</b>\r\nBcc: x@evil.example",
      message: "<script>alert(1)</script>\nSecond line",
      turnstileToken: freshToken(),
    }),
  );
  assert.equal(res.status, 200);
  const email = sent[0].body;
  assert.ok(!/[\r\n]/.test(email.subject), "no line breaks in the subject");
  assert.equal(email.subject, "New enquiry from <b>Sam</b>  Bcc: x@evil.example");
  assert.match(email.text, /Message: <script>alert\(1\)<\/script>\nSecond line/);
  assert.equal(email.html, undefined);
  assert.equal(Object.keys(email).sort().join(","), "from,reply_to,subject,text,to");
});

test("a reply-to is only ever a validated email address", async () => {
  const res = await post(
    contact,
    contactBody({ email: "sam@example.test\nBcc: x@evil.example", turnstileToken: freshToken() }),
  );
  assert.equal(res.status, 400);
  const phoneOnly = await post(
    contact,
    contactBody({ email: "", phone: "403 555 0100", turnstileToken: freshToken() }),
  );
  assert.equal(phoneOnly.status, 200);
  assert.equal(sent[0].body.reply_to, undefined);
});

test("rapid repeats each need their own token; a repeated token is refused", async () => {
  const t = freshToken();
  const results = await Promise.all(Array.from({ length: 5 }, () => post(contact, contactBody({ turnstileToken: t }))));
  const statuses = results.map((r) => r.status).sort();
  assert.deepEqual(statuses, [200, 403, 403, 403, 403]);
  assert.equal(sent.length, 1);
});

test("an email failure is never shown as success, and is retried once", async () => {
  resendStatus = [500, 500];
  const res = await post(contact, contactBody({ turnstileToken: freshToken() }));
  assert.equal(res.status, 502);
  assert.equal((await res.json()).ok, false);
  assert.equal(sent.length, 0);

  resendStatus = [503]; // first attempt fails, the retry succeeds
  const retried = await post(contact, contactBody({ turnstileToken: freshToken() }));
  assert.equal(retried.status, 200);
  assert.equal(sent.length, 1);
  assert.ok(sent[0].headers["Idempotency-Key"], "retries carry an idempotency key");

  resendStatus = [422]; // a client error is not retried
  const bad = await post(contact, contactBody({ turnstileToken: freshToken() }));
  assert.equal(bad.status, 502);
});

test("the honeypot answers ok and sends nothing", async () => {
  const res = await post(contact, contactBody({ fax_number: "123", turnstileToken: freshToken() }));
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

test("logs never contain visitor data or secrets", async () => {
  resendStatus = [500, 500];
  await post(
    contact,
    contactBody({ name: "Unique Name 7781", email: "unique7781@example.test", turnstileToken: freshToken() }),
  );
  await post(contact, contactBody({ turnstileToken: "" }));
  const all = logs.join("\n");
  assert.ok(logs.length > 0);
  for (const secret of ["Unique Name 7781", "unique7781", "test-key", "test-secret", "Hello, I need"])
    assert.ok(!all.includes(secret), `log contains ${secret}`);
});

test("errors to visitors are generic", async () => {
  resendStatus = [500, 500];
  const body = await (await post(contact, contactBody({ turnstileToken: freshToken() }))).json();
  assert.equal(body.error, "Your message couldn't be sent right now.");
});
