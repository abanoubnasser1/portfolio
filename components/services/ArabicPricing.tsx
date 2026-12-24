import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/services/Faq";
import Container from "@/components/ui/Container";
import { WHATSAPP_URL } from "@/lib/site";
import { getProjectBySlug } from "@/lib/projects";
import { getArabicPost } from "@/lib/postsAr";
import {
  arabicPackages,
  countryPricing,
  otherCountry,
  pricingWorkSlugs,
  saudiWork,
  type Country,
} from "@/lib/pricingAr";

const SITE = "https://abanoubnasser.com";
// Articles that answer what clients in each country search for before they ask for a price.
const guides: Record<Country, string[]> = {
  egypt: ["how-much-does-a-logo-cost-in-egypt", "brand-identity-designer-cairo"],
  "saudi-arabia": ["logo-brand-identity-design-riyadh", "branding-jeddah-guide", "bilingual-arabic-english-brand-identity"],
};
const fmt = (n: number) => n.toLocaleString("en-US");

// Arabic services & pricing page for one country, with FAQ and Service structured data.
export default function ArabicPricing({ country }: { country: Country }) {
  const c = countryPricing[country];
  const other = countryPricing[otherCountry(country)];
  const work = pricingWorkSlugs.map(getProjectBySlug).filter((p) => p !== undefined);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE}${c.path}#faq`,
        inLanguage: c.hreflang,
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      ...arabicPackages.map((p) => ({
        "@type": "Service",
        name: p.name,
        description: p.description,
        provider: { "@id": `${SITE}/#person` },
        areaServed: { "@type": "Country", name: country === "egypt" ? "Egypt" : "Saudi Arabia" },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: c.prices[p.slug],
            priceCurrency: c.currency,
          },
        },
      })),
    ],
  };

  return (
    <main lang="ar" dir="rtl" className="font-arabic">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      <header className="pb-14 pt-28 md:pb-20 md:pt-16">
        <Container>
          <p className="mb-5 text-sm text-zinc-500">{c.eyebrow}</p>
          <h1 className="max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.3] text-white">{c.title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-[1.9] text-zinc-400">{c.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
            <Link href="/services" hrefLang="en" className="text-zinc-500 underline-offset-4 hover:text-white hover:underline">
              English
            </Link>
            <span aria-hidden className="text-zinc-700">·</span>
            <Link href={other.path} hrefLang={other.hreflang} className="text-zinc-500 underline-offset-4 hover:text-white hover:underline">
              {c.otherLabel}
            </Link>
          </div>
        </Container>
      </header>

      {/* Packages */}
      <section aria-labelledby="packages" className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <h2 id="packages" className="mb-12 text-3xl font-bold text-white md:text-4xl">
            الباقات والأسعار
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {arabicPackages.map((p) => {
              const light = p.featured;
              return (
                <article
                  key={p.slug}
                  className={`relative flex flex-col rounded-3xl border p-7 sm:p-8 ${
                    light ? "border-white bg-white text-black" : "border-white/10 bg-white/[0.02] text-white"
                  }`}
                >
                  {light && (
                    <span className="absolute -top-3 start-7 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white ring-1 ring-white">
                      الأكثر طلبًا
                    </span>
                  )}
                  <span className={`w-fit rounded-full border px-3 py-1 text-xs ${light ? "border-black/15 text-zinc-600" : "border-white/10 text-zinc-400"}`}>
                    {p.timeline}
                  </span>
                  <h3 className="mt-8 text-2xl font-bold">{p.name}</h3>
                  <p className={`mt-3 text-sm leading-[1.9] ${light ? "text-zinc-700" : "text-zinc-400"}`}>{p.description}</p>
                  <p className="mt-6">
                    <span className={`text-sm ${light ? "text-zinc-600" : "text-zinc-500"}`}>يبدأ من </span>
                    <span className="text-3xl font-bold tabular-nums">{fmt(c.prices[p.slug])}</span>
                    <span className={`text-sm ${light ? "text-zinc-600" : "text-zinc-500"}`}> {c.currencyLabel}</span>
                  </p>
                  <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${light ? "border-black/10 text-zinc-800" : "border-white/10 text-zinc-300"}`}>
                    {p.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="text-zinc-400">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/quote?package=${p.slug}`}
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                      light ? "bg-black text-white hover:bg-zinc-800" : "border border-white/20 text-white hover:border-white/60"
                    }`}
                  >
                    اطلب عرض سعر
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-[1.9] text-zinc-500">
            الأسعار نقطة بداية. السعر النهائي يتحدد بعد مكالمة قصيرة حسب حجم المشروع، ويبقى ثابتًا قبل البدء.
          </p>
        </Container>
      </section>

      {/* Work */}
      <section aria-labelledby="work" className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <h2 id="work" className="mb-12 text-3xl font-bold text-white md:text-4xl">
            {c.workTitle}
          </h2>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {work.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p dir="ltr" className="mt-3 text-end text-sm text-zinc-300">{p.title}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {country === "saudi-arabia" && (
        <section aria-labelledby="saudi-work" className="border-t border-zinc-800 py-20 md:py-28">
          <Container>
            <h2 id="saudi-work" className="mb-4 text-3xl font-bold text-white md:text-4xl">
              أعمال لعلامات سعودية
            </h2>
            <p className="mb-10 max-w-2xl leading-[1.9] text-zinc-400">
              مشاريع صممتها لعملاء في المملكة، أغلبها ضمن فريق Showadz. التفاصيل الكاملة على Behance.
            </p>
            <ul className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2">
              {saudiWork.map((w) => (
                <li key={w.href} className="border-b border-white/10">
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5 sm:pe-8"
                  >
                    <span>
                      <span dir="ltr" className="block text-lg font-semibold text-white">{w.name}</span>
                      <span className="mt-1 block text-sm text-zinc-500">{w.note}</span>
                    </span>
                    <span aria-hidden className="text-zinc-500 transition-colors group-hover:text-white">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="faq" className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <h2 id="faq" className="mb-10 text-3xl font-bold text-white md:text-4xl">
            أسئلة شائعة
          </h2>
          <Faq items={c.faq} arabic />
          <div className="mt-10 text-sm text-zinc-500">
            <p className="mb-3">{country === "egypt" ? "اقرأ أكتر:" : "اقرأ المزيد:"}</p>
            <ul className="space-y-2">
              {guides[country].map((slug) => (
                <li key={slug}>
                  <Link href={`/blog/${slug}/ar`} className="text-zinc-300 underline underline-offset-4 hover:text-white">
                    {getArabicPost(slug).title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <h2 className="max-w-2xl text-3xl font-bold leading-[1.4] text-white md:text-4xl">
            {country === "egypt" ? "جاهز تبدأ البراند بتاعك؟" : "جاهز لبناء علامتك التجارية؟"}
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              اطلب عرض سعر
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/60"
            >
              {country === "egypt" ? "كلمني على واتساب" : "تواصل عبر واتساب"}
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
