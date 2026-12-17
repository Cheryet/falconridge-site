/**
 * Class strings for the form controls, unchanged from the React forms they replaced (option M1 field states).
 * default: a 1px ink-2 edge; hover: ink; focus: an outside 2px focus ring that appears instantly; error: a red edge
 * doubled by a 1px inset shadow, with the icon and message under the field; disabled: paper-2 with ink-2 text.
 */
import { cn } from "@/lib/utils";

const inputBase =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-card px-3.5 py-2 text-base transition-colors placeholder:text-muted-foreground focus-visible:border-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";
const fieldBase =
  "rounded-lg border border-ink-2 bg-card bg-none text-base text-ink shadow-none outline-2 outline-offset-2 outline-transparent transition-[border-color,box-shadow] duration-(--dur-micro) ease-(--ease-out) placeholder:text-ink-3 [@media(hover:hover)]:hover:border-ink focus-visible:border-ink focus-visible:outline-focus focus-visible:ring-0 aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--color-error)] aria-invalid:ring-0 [@media(hover:hover)]:aria-invalid:hover:border-error focus-visible:aria-invalid:border-error disabled:cursor-not-allowed disabled:border-rule disabled:bg-paper-2 disabled:text-ink-2 disabled:opacity-100";

export const inputClass = cn(inputBase, `h-12 px-4 ${fieldBase}`);
export const textareaClass = `block w-full min-h-28 resize-y px-4 py-3 leading-6 ${fieldBase}`;
export const labelClass = "mb-2 block font-body text-[0.9375rem] leading-snug font-semibold text-ink";
export const hintClass = "mt-1.5 min-h-[1lh] text-sm text-ink-2";
export const checkboxClass = "mt-0.5 size-5 shrink-0 accent-[var(--color-signal)]";
export const noteClass = "rounded-lg border p-5 text-[0.9375rem]";
export const linkClass = "font-semibold text-link underline underline-offset-4 hover:no-underline";
