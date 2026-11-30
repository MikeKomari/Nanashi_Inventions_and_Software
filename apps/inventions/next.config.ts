import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Nanashi Software is a separate Vercel project served at /software on this domain (F-04).
// Set SOFTWARE_ORIGIN to its address, e.g. https://nanashi-software.vercel.app. Unset: no rewrite.
const softwareOrigin = process.env.SOFTWARE_ORIGIN?.replace(/\/$/, "");

// The old Vercel address. Once the real domain is live, send visitors and Google there with a
// permanent redirect so search results move over and the two addresses don't compete.
const OLD_HOST = "nanashi-inventions.vercel.app";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const moveOldHost = Boolean(siteUrl) && new URL(siteUrl!).host !== OLD_HOST;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Engineering articles are MDX files in content/engineering/, imported as components.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // One 404 page for the whole site: needed because English and Indonesian have separate root layouts.
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  async redirects() {
    if (!moveOldHost) return [];
    return [{ source: "/:path*", has: [{ type: "host", value: OLD_HOST }], destination: `${siteUrl}/:path*`, permanent: true }];
  },
  async rewrites() {
    if (!softwareOrigin) return [];
    return [
      { source: "/software", destination: `${softwareOrigin}/software` },
      { source: "/software/:path*", destination: `${softwareOrigin}/software/:path*` },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
