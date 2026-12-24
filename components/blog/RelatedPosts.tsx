import Link from "next/link";
import type { Lang } from "@/components/blog/LangToggle";
import { getSortedPosts } from "@/lib/posts";
import { getArabicPost } from "@/lib/postsAr";

// Two more articles at the end of each one, so every article is linked from others.
export default function RelatedPosts({ slug, lang }: { slug: string; lang: Lang }) {
  const ar = lang === "ar";
  const all = getSortedPosts().filter((p) => !ar || getArabicPost(p.slug));
  const i = all.findIndex((p) => p.slug === slug);
  const next = [1, 2].map((n) => all[(i + n) % all.length]).filter((p) => p.slug !== slug);

  return (
    <nav aria-label={ar ? "مقالات أخرى" : "More articles"} className="mt-16 border-t border-white/10 pt-10">
      <p className={`mb-4 text-xs text-zinc-500 ${ar ? "text-sm" : "uppercase tracking-[0.3em]"}`}>
        {ar ? "اقرأ أيضًا" : "Keep reading"}
      </p>
      <ul className="divide-y divide-white/10">
        {next.map((p) => (
          <li key={p.slug}>
            <Link
              href={ar ? `/blog/${p.slug}/ar` : `/blog/${p.slug}`}
              className="group flex items-center justify-between gap-6 py-5 text-lg text-zinc-300 transition-colors hover:text-white"
            >
              <span>{ar ? getArabicPost(p.slug)?.title : p.title}</span>
              <span aria-hidden className="text-zinc-500 transition-colors group-hover:text-white">
                {ar ? "←" : "→"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
