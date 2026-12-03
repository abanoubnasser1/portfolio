import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import LangToggle, { type Lang } from "@/components/blog/LangToggle";
import { getSortedPosts } from "@/lib/posts";
import { getArabicPost } from "@/lib/postsAr";

const text = {
  en: {
    back: "Back Home",
    arrow: "←",
    eyebrow: "Blog",
    title: "Thoughts on branding & design",
    read: "Read article",
    readArrow: "→",
    locale: "en-US",
  },
  ar: {
    back: "العودة للرئيسية",
    arrow: "→",
    eyebrow: "المدونة",
    title: "أفكار عن البراندنج والتصميم",
    read: "اقرأ المقال",
    readArrow: "←",
    locale: "ar-EG-u-nu-latn",
  },
};

// The blog list in English (/blog) or Arabic (/blog/ar).
export default function BlogIndex({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const t = text[lang];
  const posts = getSortedPosts()
    .map((p) => {
      if (!ar) return { ...p, href: `/blog/${p.slug}` };
      const a = getArabicPost(p.slug);
      return a ? { ...p, ...a, href: `/blog/${p.slug}/ar` } : null;
    })
    .filter((p) => p !== null);

  return (
    <main className="pb-24 pt-28 md:pb-32 md:pt-16">
      <Container>
        <div lang={lang} dir={ar ? "rtl" : "ltr"} className={ar ? "font-arabic" : undefined}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-12">
            <Link
              href="/"
              className={`inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white ${
                ar ? "" : "uppercase tracking-[0.3em]"
              }`}
            >
              <span aria-hidden>{t.arrow}</span>
              <span>{t.back}</span>
            </Link>
            <LangToggle lang={lang} enHref="/blog" arHref="/blog/ar" />
          </div>

          <p className={`mb-4 text-xs text-zinc-500 ${ar ? "text-sm" : "uppercase tracking-[0.4em]"}`}>{t.eyebrow}</p>
          <h1
            className={`mb-16 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-bold text-white ${
              ar ? "font-arabic leading-[1.3]" : "font-syne leading-[1.05]"
            }`}
          >
            {t.title}
          </h1>

          <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
            {posts.map((post, i) => (
              <Link key={post.slug} href={post.href} className="group flex flex-col">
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

                <div className={`mt-6 flex items-center gap-3 text-xs text-zinc-500 ${ar ? "" : "uppercase tracking-widest"}`}>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString(t.locale, { year: "numeric", month: "short", day: "numeric" })}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2
                  className={`mt-3 text-2xl font-bold text-white transition-colors group-hover:text-zinc-300 sm:text-3xl ${
                    ar ? "font-arabic leading-[1.45]" : "font-syne leading-snug"
                  }`}
                >
                  {post.title}
                </h2>
                <p className={`mt-3 max-w-xl text-base text-zinc-400 ${ar ? "leading-[1.9]" : "leading-relaxed"}`}>
                  {post.excerpt}
                </p>
                <span
                  className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white ${
                    ar ? "text-sm" : "uppercase tracking-[0.25em]"
                  }`}
                >
                  <span>{t.read}</span>
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {t.readArrow}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
