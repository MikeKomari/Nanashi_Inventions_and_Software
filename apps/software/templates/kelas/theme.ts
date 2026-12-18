// Fonts and colours of the 09 Kelas template. Space Grotesk for headings and text, Caveat for small
// handwritten notes in the margins, like a sketchbook. Used only on the kelas demo route.
// Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { Caveat, Space_Grotesk } from "next/font/google";
import type { KelasContent } from "./schema";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", preload: false });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat", display: "swap", preload: false });

export const kelasFontClassName = `${grotesk.variable} ${caveat.variable}`;

export function kelasThemeStyle(c: KelasContent["colors"]): CSSProperties {
  return {
    "--kelas-background": c.background,
    "--kelas-text": c.text,
    "--kelas-text-muted": c.textMuted,
    "--kelas-panel": c.panel,
    "--kelas-accent": c.accent,
    "--kelas-on-accent": c.onAccent,
    "--kelas-tomato": c.tomato,
    "--kelas-on-tomato": c.onTomato,
    "--kelas-cobalt": c.cobalt,
    "--kelas-on-cobalt": c.onCobalt,
    "--kelas-sunflower": c.sunflower,
    "--kelas-on-sunflower": c.onSunflower,
  } as CSSProperties;
}
