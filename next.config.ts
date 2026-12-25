import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

// Which outside services the pages may load from or send to. Adding a new
// service (embeds, analytics, fonts) means adding its address here.
// 'unsafe-inline' stays because the pages are static: Next.js and Analytics use
// inline scripts, and per-request nonces would make every page dynamic.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://www.googletagmanager.com${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  // docs.google.com receives the forms (lib/googleForm.ts); the rest is Analytics.
  `connect-src 'self' https://docs.google.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactCompiler: true,
  // Each tool's own page is a plain HTML file in public/<slug>, in the style of the tool itself.
  async rewrites() {
    return ["bob", "km", "stay-here", "AdvancedTrackpad", "deb-runner"].map((slug) => ({ source: `/${slug}`, destination: `/${slug}/index.html` }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // One address for Google: www and the old /home URL both go to the main site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.abanoubnasser.com" }],
        destination: "https://abanoubnasser.com/:path*",
        permanent: true,
      },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};


export default nextConfig;
