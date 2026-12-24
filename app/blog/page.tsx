import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import BlogIndex from "@/components/blog/BlogIndex";

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Branding & Logo Design Blog",
  description:
    "Practical articles on branding, logo design, color and visual identity for founders and growing businesses.",
  alternates: { canonical: "/blog", languages: { en: "/blog", ar: "/blog/ar" } },
  openGraph: {
    title: "Branding & Logo Design Blog | Abanoub Nasser",
    description: "Practical articles on branding, logo design, color and visual identity.",
    url: "/blog",
    type: "website",
    images: shareImages,
  },
};

export default function BlogIndexPage() {
  return <BlogIndex lang="en" />;
}
