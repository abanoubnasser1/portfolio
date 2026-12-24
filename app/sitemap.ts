import { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/posts";
import { postsAr } from "@/lib/postsAr";
import { tools } from "@/lib/tools";

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://abanoubnasser.com";

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Each post in English, plus its Arabic version where one exists, linked to each other with hreflang.
  const blogPages: MetadataRoute.Sitemap = getPublishedPosts().flatMap((post) => {
    const en = `${baseUrl}/blog/${post.slug}`;
    const ar = `${en}/ar`;
    const hasAr = post.slug in postsAr;
    const alternates = hasAr ? { languages: { en, ar } } : undefined;
    const base = { lastModified: new Date(post.date), changeFrequency: "monthly" as const, priority: 0.7, alternates };
    return hasAr ? [{ url: en, ...base }, { url: ar, ...base }] : [{ url: en, ...base }];
  });

  // Dates only where they are true: Google ignores lastmod on sites where every page says "today".
  const latestPost = getPublishedPosts().map((p) => p.date).sort().at(-1);

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    ...["work", "services", "tools", "about", "contact"].map((p) => ({
      url: `${baseUrl}/${p}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Each tool's own page (public/<slug>/index.html).
    ...tools.map((t) => ({
      url: `${baseUrl}/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Arabic pricing pages for Egypt and Saudi Arabia, linked to each other and to /services.
    ...["egypt", "saudi-arabia"].map((c) => ({
      url: `${baseUrl}/services/${c}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          "ar-EG": `${baseUrl}/services/egypt`,
          "ar-SA": `${baseUrl}/services/saudi-arabia`,
          en: `${baseUrl}/services`,
        },
      },
    })),
    { url: `${baseUrl}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/blog/ar`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.6 },
    ...projectPages,
    ...blogPages,
  ];
}