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
  // Smooth cross-fade between pages (see components/transition/PageTransition.tsx).
  experimental: {
    viewTransition: true,
  },
};


export default nextConfig;
