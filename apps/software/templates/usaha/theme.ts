// Fonts and colours of the 07 Usaha template. IBM Plex Sans for text and headings, IBM Plex Mono for
// numbers and small labels, like a technical drawing. Used only on the usaha demo route.
// Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import type { UsahaContent } from "./schema";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap", preload: false });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-plex-mono", display: "swap", preload: false });

export const usahaFontClassName = `${plex.variable} ${plexMono.variable}`;

export function usahaThemeStyle(c: UsahaContent["colors"]): CSSProperties {
  return {
    "--usaha-background": c.background,
    "--usaha-text": c.text,
    "--usaha-text-muted": c.textMuted,
    "--usaha-panel": c.panel,
    "--usaha-line": c.line,
    "--usaha-accent": c.accent,
    "--usaha-on-accent": c.onAccent,
    "--usaha-band": c.band,
    "--usaha-on-band": c.onBand,
  } as CSSProperties;
}
