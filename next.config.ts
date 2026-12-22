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
  // Stay Here's own page is a plain HTML file in public/stay-here.
  async rewrites() {
    return [{ source: "/stay-here", destination: "/stay-here/index.html" }];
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
