// Fonts and colours of the 02 Warung template. Fredoka (round, friendly, like a hand-painted sign) for
// headings and Nunito Sans for text, used only on the warung demo route. Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { Fredoka, Nunito_Sans } from "next/font/google";
import type { WarungContent } from "./schema";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fredoka", display: "swap", preload: false });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap", preload: false });

export const warungFontClassName = `${fredoka.variable} ${nunito.variable}`;

export function warungThemeStyle(c: WarungContent["colors"]): CSSProperties {
  return {
    "--warung-background": c.background,
    "--warung-text": c.text,
    "--warung-text-muted": c.textMuted,
    "--warung-panel": c.panel,
    "--warung-accent": c.accent,
    "--warung-on-accent": c.onAccent,
    "--warung-sign": c.sign,
    "--warung-on-sign": c.onSign,
    "--warung-leaf": c.leaf,
    "--warung-on-leaf": c.onLeaf,
  } as CSSProperties;
}
