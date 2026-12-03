import Link from "next/link";

export type Lang = "en" | "ar";

// EN | عربي switch. Each language has its own URL so both versions are indexed by search engines.
export default function LangToggle({ lang, enHref, arHref }: { lang: Lang; enHref: string; arHref: string }) {
  const item = (l: Lang, href: string, label: string) => (
    <Link
      href={href}
      hrefLang={l}
      aria-current={l === lang ? "page" : undefined}
      className={`rounded-full px-4 py-1.5 transition-colors ${
        l === lang ? "bg-white text-black" : "text-zinc-400 hover:text-white"
      } ${l === "ar" ? "font-arabic" : ""}`}
    >
      {label}
    </Link>
  );
  return (
    <div
      dir="ltr"
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-1 rounded-full border border-white/15 p-1 text-sm font-medium"
    >
      {item("en", enHref, "EN")}
      {item("ar", arHref, "عربي")}
    </div>
  );
}
