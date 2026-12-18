// Display formats shared by every template. Indonesian conventions.

const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

/** 28000 → "Rp 28.000" (Intl puts a no-break space after "Rp", so the price never wraps). */
export const formatPrice = (rupiah: number) => idr.format(rupiah);

/** "07:00" → "07.00" (Indonesian writes times with a dot). */
export const formatTime = (hhmm: string) => hhmm.replace(":", ".");

/** 6282283058878 → "0822-8305-8878": the local form people recognise. */
export function formatWhatsAppDisplay(number: string): string {
  const local = `0${number.slice(2)}`;
  return local.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");
}

const dayFmt = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const dayShortFmt = new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

/** "2026-12-20" → "Minggu, 20 Desember" (calendar dates are kept as YYYY-MM-DD strings, read in UTC). */
export const formatDate = (iso: string) => dayFmt.format(new Date(`${iso}T00:00:00Z`));

/** "2026-12-20" → "Min, 20 Des". */
export const formatDateShort = (iso: string) => dayShortFmt.format(new Date(`${iso}T00:00:00Z`)).replace(/\./g, "");

/** 120 → "120 m²". */
export const formatArea = (m2: number) => `${new Intl.NumberFormat("id-ID").format(m2)} m²`;

const oneDecimal = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

/** Big prices the way people say them: 1250000000 → "Rp1,25 M", 45000000 → "Rp45 jt", 850000 → "Rp850 rb". */
export function formatPriceShort(rupiah: number): string {
  if (rupiah >= 1_000_000_000) return `Rp${oneDecimal.format(rupiah / 1_000_000_000)} M`;
  if (rupiah >= 1_000_000) return `Rp${oneDecimal.format(rupiah / 1_000_000)} jt`;
  if (rupiah >= 1_000) return `Rp${oneDecimal.format(rupiah / 1_000)} rb`;
  return formatPrice(rupiah);
}
