// The only place WhatsApp links are built, on the site and in every template.

/** Indonesian numbers are stored as 62… (no "+", no leading 0). */
export const WHATSAPP_NUMBER = /^62\d{8,13}$/;

export function waLink(number: string, message: string): string {
  if (!WHATSAPP_NUMBER.test(number)) throw new Error(`Invalid WhatsApp number: ${number}`);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** "Label: value", or nothing when the value is empty (so optional answers drop out of the message). */
export function waField(label: string, value: string | number | undefined | null): string | undefined {
  const v = typeof value === "number" ? String(value) : value?.trim();
  return v ? `${label}: ${v}` : undefined;
}

/**
 * Builds a tidy WhatsApp message from blocks: a string is one paragraph, an array is lines of one paragraph.
 * Empty lines and empty blocks drop out; paragraphs are separated by a blank line. Used by every order,
 * booking and form in the templates, so the messages owners receive always look the same.
 */
export function waMessage(blocks: ReadonlyArray<string | ReadonlyArray<string | undefined | false> | undefined | false>): string {
  return blocks
    .map((b) => (typeof b === "string" ? b.trim() : b ? b.filter((l): l is string => Boolean(l && l.trim())).join("\n") : ""))
    .filter(Boolean)
    .join("\n\n");
}
