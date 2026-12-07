import type { Metadata, Viewport } from "next";
import { asset, SITE_ORIGIN } from "@/lib/site";
import { id as t } from "@/content/site/id";
import { SiteShell } from "@/components/site/SiteShell";
import "@/styles/site.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  icons: {
    // PNG/ICO first: Google's result favicon needs a square raster that's a multiple of 48px.
    icon: [
      { url: asset("/favicon.ico"), sizes: "48x48" },
      { url: asset("/icon-96.png"), type: "image/png", sizes: "96x96" },
      { url: asset("/icon-192.png"), type: "image/png", sizes: "192x192" },
      { url: asset("/brand/nanashi-symbol-small-color.svg"), type: "image/svg+xml" },
    ],
    apple: { url: asset("/apple-touch-icon.png"), sizes: "180x180" },
  },
  openGraph: { siteName: "Nanashi Software", locale: "id_ID", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

/** Indonesian (default) root layout: /, /template, /tentang. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell t={t}>{children}</SiteShell>;
}
