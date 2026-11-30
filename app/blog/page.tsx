import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { getSortedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical articles on branding, logo design, color and visual identity for founders and growing businesses.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Abanoub Nasser",
    description:
      "Practical articles on branding, logo design, color and visual identity.",
    url: "/blog",
    type: "website",
  },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export default function BlogIndexPage() {
  const posts = getSortedPosts();

  return (
    <main className="pb-24 pt-28 md:pb-32 md:pt-16">
      <Container>
        <Link
          href="/"
          className="mb-10 inline-block text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-white md:mb-12"
        >
          ← Back Home
        </Link>

        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
          Blog
        </p>
        <h1 className="font-syne mb-16 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] text-white">
          Thoughts on branding &amp; design
        </h1>

        <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                {post.coverImage && (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    priority={i < 2}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-widest text-zinc-500">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden>·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="font-syne mt-3 text-2xl font-bold leading-snug text-white transition-colors group-hover:text-zinc-300 sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-400">
                {post.excerpt}
              </p>
              <span className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                Read article →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
