import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import { posts, getPostBySlug } from "@/lib/posts";
import Markdown from "@/components/blog/Markdown";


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

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: post.coverImage ? `https://abanoubnasser.com${post.coverImage}` : undefined,
    url: `https://abanoubnasser.com/blog/${post.slug}`,
    author: { "@type": "Person", name: "Abanoub Nasser", url: "https://abanoubnasser.com" },
  };

  return (
    <main className="pb-24 pt-28 md:pb-32 md:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
      />

      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="mb-10 inline-block text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-white"
        >
          ← Back to blog
        </Link>

        <p className="mb-4 text-xs uppercase tracking-widest text-zinc-500">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.readTime}
        </p>

        <h1 className="font-syne mb-10 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-white">
          {post.title}
        </h1>

        <div className="flex flex-col gap-6">
         <Markdown content={post.content} />
        </div>
      </Container>
    </main>
  );
}