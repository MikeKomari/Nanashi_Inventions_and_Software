// Fonts and colours of the 08 Properti template. Instrument Serif for prices and headings (calm, like a
// printed brochure) and Manrope for text and numbers, used only on the properti demo route.
// Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { Instrument_Serif, Manrope } from "next/font/google";
import type { PropertiContent } from "./schema";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument", display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", preload: false });

export const propertiFontClassName = `${serif.variable} ${manrope.variable}`;

export function propertiThemeStyle(c: PropertiContent["colors"]): CSSProperties {
  return {
    "--properti-background": c.background,
    "--properti-text": c.text,
    "--properti-text-muted": c.textMuted,
    "--properti-panel": c.panel,
    "--properti-accent": c.accent,
    "--properti-on-accent": c.onAccent,
    "--properti-price": c.price,
  } as CSSProperties;
}
