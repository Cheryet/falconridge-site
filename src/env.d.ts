interface ImportMetaEnv {
  /** Form backend endpoints (TBD provider). Unset = forms show "not connected yet". */
  readonly PUBLIC_FORM_ENDPOINT_CONTACT?: string;
  readonly PUBLIC_FORM_ENDPOINT_AUDIT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
