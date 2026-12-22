import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mir-s3-cdn-cf.behance.net",
      },
    ],
  },
  reactCompiler: true,
  // Each tool's own page is a plain HTML file in public/<slug>, in the style of the tool itself.
  async rewrites() {
    return ["bob", "km", "stay-here"].map((slug) => ({ source: `/${slug}`, destination: `/${slug}/index.html` }));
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
  // Smooth cross-fade between pages (see components/transition/PageTransition.tsx).
  experimental: {
    viewTransition: true,
  },
};


export default nextConfig;
