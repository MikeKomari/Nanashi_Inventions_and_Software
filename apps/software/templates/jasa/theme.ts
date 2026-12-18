// Fonts and colours of the 05 Jasa template. Archivo only: its width axis gives the extra-wide, ticket-like
// headings (font-stretch 125%) and the normal-width text from one file. Used only on the jasa demo route.
// Never Sora or Plus Jakarta Sans here.
import type { CSSProperties } from "react";
// preload: false — see toko/theme.ts: every template's @font-face lands in one shared CSS file.
import { Archivo } from "next/font/google";
import type { JasaContent } from "./schema";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", preload: false });

export const jasaFontClassName = archivo.variable;

/** The client's colours as the CSS variables jasa.css maps into its theme. */
export function jasaThemeStyle(c: JasaContent["colors"]): CSSProperties {
  return {
    "--jasa-background": c.background,
    "--jasa-text": c.text,
    "--jasa-text-muted": c.textMuted,
    "--jasa-panel": c.panel,
    "--jasa-accent": c.accent,
    "--jasa-on-accent": c.onAccent,
    "--jasa-band": c.band,
    "--jasa-on-band": c.onBand,
  } as CSSProperties;
}
