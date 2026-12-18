import type { Copy } from "@/content/i18n/en";
import { LIMITS, type ErrorCode } from "@/lib/submit";

/** The words for one field's error, with its length limit filled in. */
export function errorText(f: Copy["forms"], code: ErrorCode | undefined, field: keyof typeof LIMITS) {
  if (!code) return undefined;
  return code === "tooLong" ? f.errors.tooLong.replace("{max}", LIMITS[field].toLocaleString("en")) : f.errors[code];
}

/** Moves focus to the first field with an error, in form order. */
export function focusFirstError(form: HTMLFormElement, names: string[]) {
  for (const n of names) {
    const el = form.elements.namedItem(n);
    if (el instanceof HTMLElement) {
      el.focus();
      return;
    }
  }
}
