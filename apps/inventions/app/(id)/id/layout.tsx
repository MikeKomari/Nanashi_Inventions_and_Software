import type { Metadata, Viewport } from "next";
import { GOOGLE_SITE_VERIFICATION, SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import { COLOR } from "@/styles/tokens";
import { id as t } from "@/content/i18n/id";
import { RootShell } from "@/components/layout/RootShell";
import "@/styles/site.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  icons: {
    // PNG/ICO first: Google's result favicon needs a square raster that's a multiple of 48px.
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/nanashi-symbol-small-color.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: COLOR.bg };

/** Indonesian pages (/id): their own root layout so <html lang="id">. */
export default function IndonesianLayout({ children }: { children: React.ReactNode }) {
  return <RootShell t={t}>{children}</RootShell>;
}
