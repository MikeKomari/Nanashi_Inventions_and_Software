// Fonts and colours of the 03 Bakery template. Caprasimo (soft and chunky, like piped icing) for headings and
// Work Sans for text, used only on the bakery demo route. Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { Caprasimo, Work_Sans } from "next/font/google";
import type { BakeryContent } from "./schema";

const caprasimo = Caprasimo({ subsets: ["latin"], weight: "400", variable: "--font-caprasimo", display: "swap", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", display: "swap", preload: false });

export const bakeryFontClassName = `${caprasimo.variable} ${workSans.variable}`;

export function bakeryThemeStyle(c: BakeryContent["colors"]): CSSProperties {
  return {
    "--bakery-background": c.background,
    "--bakery-text": c.text,
    "--bakery-text-muted": c.textMuted,
    "--bakery-panel": c.panel,
    "--bakery-accent": c.accent,
    "--bakery-on-accent": c.onAccent,
    "--bakery-butter": c.butter,
    "--bakery-on-butter": c.onButter,
    "--bakery-cocoa": c.cocoa,
    "--bakery-on-cocoa": c.onCocoa,
  } as CSSProperties;
}
