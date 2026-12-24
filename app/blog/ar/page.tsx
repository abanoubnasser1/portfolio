import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import BlogIndex from "@/components/blog/BlogIndex";

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "مدونة البراندنج وتصميم اللوجو",
  description:
    "مقالات عملية عن البراندنج وتصميم اللوجو والألوان والهوية البصرية لأصحاب الأنشطة في مصر والسعودية والخليج.",
  alternates: { canonical: "/blog/ar", languages: { en: "/blog", ar: "/blog/ar" } },
  openGraph: {
    title: "مدونة البراندنج وتصميم اللوجو | Abanoub Nasser",
    description: "مقالات عملية عن البراندنج وتصميم اللوجو والهوية البصرية.",
    url: "/blog/ar",
    type: "website",
    images: shareImages,
    locale: "ar_EG",
  },
};

export default function ArabicBlogIndexPage() {
  return <BlogIndex lang="ar" />;
}
