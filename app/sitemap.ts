import { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { posts } from "@/lib/posts";
import { postsAr } from "@/lib/postsAr";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://abanoubnasser.com";

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Each post in English, plus its Arabic version where one exists, linked to each other with hreflang.
  const blogPages: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const en = `${baseUrl}/blog/${post.slug}`;
    const ar = `${en}/ar`;
    const hasAr = post.slug in postsAr;
    const alternates = hasAr ? { languages: { en, ar } } : undefined;
    const base = { lastModified: new Date(post.date), changeFrequency: "monthly" as const, priority: 0.7, alternates };
    return hasAr ? [{ url: en, ...base }, { url: ar, ...base }] : [{ url: en, ...base }];
  });

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...["work", "services", "about", "contact"].map((p) => ({
      url: `${baseUrl}/${p}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/blog/ar`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 },
    ...projectPages,
    ...blogPages,
  ];
}