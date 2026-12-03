import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { postsAr, getArabicPost } from "@/lib/postsAr";
import PostArticle from "@/components/blog/PostArticle";

export function generateStaticParams() {
  return Object.keys(postsAr).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const ar = getArabicPost(slug);
  if (!post || !ar) return {};

  const images = post.coverImage ? [{ url: post.coverImage, width: 1600, height: 900 }] : undefined;

  return {
    title: ar.title,
    description: ar.excerpt,
    alternates: {
      canonical: `/blog/${slug}/ar`,
      languages: { en: `/blog/${slug}`, ar: `/blog/${slug}/ar` },
    },
    openGraph: {
      title: ar.title,
      description: ar.excerpt,
      url: `/blog/${slug}/ar`,
      type: "article",
      locale: "ar_EG",
      publishedTime: post.date,
      authors: ["Abanoub Nasser"],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: ar.title,
      description: ar.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function ArabicBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const ar = getArabicPost(slug);
  if (!post || !ar) notFound();

  return (
    <PostArticle
      post={post}
      lang="ar"
      title={ar.title}
      excerpt={ar.excerpt}
      readTime={ar.readTime}
      content={ar.content}
    />
  );
}
