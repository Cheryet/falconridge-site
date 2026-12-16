interface ImportMetaEnv {
  /** Form endpoints (/api/audit, /api/contact on Vercel; see docs/launch.md). Unset = forms show "not connected yet". */
  readonly PUBLIC_FORM_ENDPOINT_CONTACT?: string;
  readonly PUBLIC_FORM_ENDPOINT_AUDIT?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
