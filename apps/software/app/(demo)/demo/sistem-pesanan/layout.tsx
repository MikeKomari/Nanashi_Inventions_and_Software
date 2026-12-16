import type { Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { kafeFontClassName, kafeThemeStyle } from "@/templates/kafe/theme";
import { TrackClicks, TrackDemoView } from "@/components/site/TrackClicks";
import cafe from "@/content/demo/kopi-elysia.json";
import "@/components/demo/pesanan/pesanan.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: cafe.colors.band };

/** Root layout of the order dashboard demo: Kopi Elysia's fonts and colours, never the Nanashi site styles. */
export default function SystemDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={kafeFontClassName}>
      <body style={kafeThemeStyle(cafe.colors)}>
        {children}
        <TrackClicks />
        <TrackDemoView template="sistem-pesanan" />
        <Analytics />
      </body>
    </html>
  );
}
