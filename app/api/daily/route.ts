import { revalidatePath } from "next/cache";
import { getPublishedPosts } from "@/lib/posts";
import { postsAr } from "@/lib/postsAr";
import { SITE } from "@/lib/seo";

// Public by design: the same key is served at /<key>.txt to prove we own the site.
const INDEXNOW_KEY = "3b8f05d9f4cc1413c9cdf51f25b64cec";

export const dynamic = "force-dynamic";

// Runs every morning (vercel.json). Hourly re-rendering still shows the first
// visitor the old page, so a post published today could open as "not found" for
// whoever arrives first. This refreshes the blog before anyone does, and tells
// Bing (which also feeds Copilot and other AI search) about today's post.
export async function GET() {
  revalidatePath("/blog");
  revalidatePath("/blog/ar");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/blog/[slug]/ar", "page");
  revalidatePath("/sitemap.xml");

  const today = new Date().toISOString().slice(0, 10);
  const urlList = getPublishedPosts()
    .filter((p) => p.date === today)
    .flatMap((p) => [`${SITE}/blog/${p.slug}`, ...(p.slug in postsAr ? [`${SITE}/blog/${p.slug}/ar`] : [])]);

  let indexNow: number | string | null = null;
  if (urlList.length && process.env.VERCEL_ENV === "production") {
    try {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: new URL(SITE).host, key: INDEXNOW_KEY, urlList }),
      });
      indexNow = res.status;
    } catch {
      indexNow = "failed";
    }
  }

  return Response.json({ refreshed: true, newPosts: urlList, indexNow });
}
