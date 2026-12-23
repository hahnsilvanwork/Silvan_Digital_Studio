import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next writes AGENTS.md/CLAUDE.md into the repository root on every dev start.
  // The project keeps its own guidance under docs/, so this stays off.
  agentRules: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        // Keep inquiry query data out of same-origin referrers as well.
        { key: "Referrer-Policy", value: "strict-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; script-src-attr 'none'" },
        // postbuild adds an enforced per-document meta CSP with exact inline hashes.
        ...(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
          ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        { source: "/demos/:demo", destination: "/demos/:demo/index.html" },
        { source: "/demos/:demo/:path*", destination: "/demos/:demo/:path*/index.html" },
      ],
    };
  },
  async redirects() {
    const legacy = { archa: "schreinerei", falkenried: "schreinerei", lumen: "cafe-vogel", "architech-studio": "spurwerk", "steiner-handwerk": "spurwerk", "vanguard-apparel": "salon-lumiere" };
    return [...Object.entries(legacy).flatMap(([oldSlug, slug]) => [
      { source: `/work/${oldSlug}`, destination: `/work/${slug}`, permanent: true },
      { source: `/en/work/${oldSlug}`, destination: `/en/work/${slug}`, permanent: true },
    ]),
      { source: "/preise", destination: "/prices", permanent: true },
      { source: "/demos/handwerk/:path*", destination: "https://silvan-demo-spurwerk.vercel.app/", permanent: true },
      { source: "/demos/falkenried/:path*", destination: "/work/schreinerei", permanent: true },
      // The project's own vercel.app address must not compete with the real domain in search engines.
      { source: "/:path*", has: [{ type: "host", value: "silvan-digital-studio.vercel.app" }], destination: "https://silvandigital.ch/:path*", permanent: true },
    ];
  },
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      // Only these refreshed screenshots use a cache version. Arbitrary image
      // query strings remain disallowed.
      ...["schreinerei", "cafe-vogel", "salon-lumiere", "spurwerk"].map(project => ({
        pathname: `/images/projects/${project}-retina.webp`,
        search: "?v=20261223d",
      })),
    ],
    qualities: [75, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2880, 3840],
    // AVIF first, WebP as the fallback. Measured on this site's own assets, AVIF
    // lands 26-36% under the WebP the optimizer already produces, at the sizes
    // actually served. Browsers that cannot read it still get the WebP.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
