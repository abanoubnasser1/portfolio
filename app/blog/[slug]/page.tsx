import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts, getPostBySlug } from "@/lib/posts";
import { getArabicPost } from "@/lib/postsAr";
import PostArticle from "@/components/blog/PostArticle";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const images = post.coverImage ? [{ url: post.coverImage, width: 1600, height: 900 }] : undefined;
  const hasArabic = Boolean(getArabicPost(slug));

  return {
    title: post.title,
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
      images: post.coverImage ? [post.coverImage] : undefined,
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
