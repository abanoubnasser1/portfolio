import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPosts, getPostBySlug } from "@/lib/posts";
import { getArabicPost } from "@/lib/postsAr";
import PostArticle from "@/components/blog/PostArticle";

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  // Share previews use a 1200x630 JPG next to the cover: LinkedIn does not render WebP previews.
  const og = post.coverImage?.replace(/cover.webp$/, "og.jpg");
  const images = og ? [{ url: og, width: 1200, height: 630 }] : undefined;
  const hasArabic = Boolean(getArabicPost(slug));

  return {
    title: { absolute: post.title },
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
      languages: hasArabic ? { en: `/blog/${post.slug}`, ar: `/blog/${post.slug}/ar` } : undefined,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      locale: "en_US",
      publishedTime: post.date,
      authors: ["Abanoub Nasser"],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: og ? [og] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <PostArticle
      post={post}
      lang="en"
      title={post.title}
      excerpt={post.excerpt}
      readTime={post.readTime}
      content={post.content}
    />
  );
}
