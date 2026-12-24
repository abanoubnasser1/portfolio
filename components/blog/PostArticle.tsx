import Link from "next/link";
import Container from "@/components/ui/Container";
import Markdown from "@/components/blog/Markdown";
import LangToggle, { type Lang } from "@/components/blog/LangToggle";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { SITE, breadcrumbs } from "@/lib/seo";
import type { BlogPost } from "@/lib/posts";

const text = {
  en: { back: "Back to blog", arrow: "←", locale: "en-US", list: "/blog" },
  ar: { back: "العودة إلى المدونة", arrow: "→", locale: "ar-EG-u-nu-latn", list: "/blog/ar" },
};

export function articleSchema(post: BlogPost, lang: Lang, title: string, excerpt: string) {
  const path = lang === "ar" ? `/blog/${post.slug}/ar` : `/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    inLanguage: lang,
    datePublished: post.date,
    image: post.coverImage ? `${SITE}${post.coverImage.replace(/cover.webp$/, "og.jpg")}` : undefined,
    url: `${SITE}${path}`,
    mainEntityOfPage: `${SITE}${path}`,
    author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Abanoub Nasser", url: "https://abanoubnasser.com" },
  };
}

export default function PostArticle({
  post,
  lang,
  title,
  excerpt,
  readTime,
  content,
}: {
  post: BlogPost;
  lang: Lang;
  title: string;
  excerpt: string;
  readTime: string;
  content: string;
}) {
  const ar = lang === "ar";
  const t = text[lang];

  return (
    <main className="pb-24 pt-28 md:pb-32 md:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleSchema(post, lang, title, excerpt),
            breadcrumbs([
              [ar ? "الرئيسية" : "Home", "/"],
              [ar ? "المدونة" : "Blog", t.list],
              [title, ar ? `/blog/${post.slug}/ar` : `/blog/${post.slug}`],
            ]),
          ]).replace(/</g, "\\u003c"),
        }}
      />

      <Container className="max-w-3xl">
        <article lang={lang} dir={ar ? "rtl" : "ltr"} className={ar ? "font-arabic" : undefined}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={t.list}
              className={`inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white ${
                ar ? "" : "uppercase tracking-[0.3em]"
              }`}
            >
              <span aria-hidden>{t.arrow}</span>
              <span>{t.back}</span>
            </Link>
            <LangToggle lang={lang} enHref={`/blog/${post.slug}`} arHref={`/blog/${post.slug}/ar`} />
          </div>

          <p className={`mb-4 text-xs text-zinc-500 ${ar ? "" : "uppercase tracking-widest"}`}>
            {new Date(post.date).toLocaleDateString(t.locale, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {readTime}
          </p>

          <h1
            className={`text-[clamp(2rem,5vw,3.25rem)] font-bold text-white ${
              ar ? "font-arabic leading-[1.35]" : "font-syne leading-[1.1] tracking-[-0.01em]"
            }`}
          >
            {title}
          </h1>

          <p className={`mt-6 text-lg text-zinc-400 md:text-xl ${ar ? "leading-[1.9]" : "leading-relaxed"}`}>{excerpt}</p>

          <hr className="my-12 border-white/10" />

          <div>
            <Markdown content={content} lang={lang} />
          </div>
          <RelatedPosts slug={post.slug} lang={lang} />
        </article>
      </Container>
    </main>
  );
}
