import Link from "next/link";
import ScrollBlurText from "@/components/text/ScrollBlurText";
import Container from "@/components/ui/Container";
import { MoreLink } from "@/components/ui/PageHeader";
import { formatPackagePrice, type Currency } from "@/lib/currency";

type Service = {
  slug: string;
  title: string;
  timeline: string;
  description: string;
  includes: string[];
  featured?: boolean;
};

const services: Service[] = [
  {
    slug: "logo",
    title: "Logo Design",
    timeline: "7–10 days",
    description: "A distinctive mark for businesses that need to launch fast.",
    includes: [
      "2 initial concepts",
      "Primary logo + variations",
      "Color & mono versions",
      "3 revision rounds",
    ],
  },
  {
    slug: "identity",
    title: "Brand Identity",
    timeline: "2–3 weeks",
    description: "A complete visual system your team can use everywhere.",
    includes: [
      "Everything in Logo Design",
      "Color palette & typography",
      "Patterns & brand elements",
      "Brand guidelines PDF",
      "Social media templates",
    ],
  },
  {
    slug: "brand-website",
    title: "Brand + Website",
    timeline: "4–6 weeks",
    description: "Your identity and a fast website, designed and built as one.",
    includes: [
      "Everything in Brand Identity",
      "Up to 5-page responsive website",
      "On-page SEO setup",
      "Domain & hosting setup",
      "1 month of support",
    ],
    featured: true,
  },
  {
    slug: "packaging",
    title: "Packaging Design",
    timeline: "per product",
    description: "Shelf-ready packaging that sells before anyone reads it.",
    includes: [
      "Structure & label design",
      "Print-ready files",
      "Realistic 3D mockups",
      "Printer coordination",
    ],
  },
];

const quoteLink = (slug: string) => `/quote?package=${slug}`;

// Home page: a card per package without prices, linking to /services.
function ServicesSummary() {
  return (
    <section id="services" className="border-t border-zinc-800 py-24 md:py-32">
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">What I Do</p>
            <ScrollBlurText
              as="h2"
              text="Services"
              start="start 0.92"
              end="start 0.6"
              className="font-syne max-w-2xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-white"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400 md:text-right">
            Four clear packages, from a single logo to a full brand and website. Every project gets a fixed quote after a short discovery call.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => {
            const dark = !s.featured;
            return (
              <Link
                key={s.title}
                href="/services"
                className={`group relative flex flex-col rounded-3xl border p-7 transition-colors duration-300 sm:p-8 ${
                  dark ? "border-white/10 bg-white/[0.02] hover:border-white/30" : "border-white bg-white text-black"
                }`}
              >
                {s.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-black px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white sm:left-8">
                    Most chosen
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <span className={`font-syne text-5xl font-bold ${dark ? "text-white/10" : "text-black/15"}`}>
                    0{i + 1}
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.2em] ${dark ? "border-white/10 text-zinc-400" : "border-black/15 text-zinc-600"}`}>
                    {s.timeline}
                  </span>
                </div>

                <h3 className="font-syne mt-10 text-2xl font-bold">{s.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-700"}`}>{s.description}</p>

                <ul className={`mt-7 flex-1 space-y-2.5 border-t pt-6 text-sm ${dark ? "border-white/10 text-zinc-300" : "border-black/10 text-zinc-800"}`}>
                  {s.includes.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className={dark ? "text-zinc-500" : "text-zinc-400"}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <span className={`mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-white" : "text-black"}`}>
                  Details
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <MoreLink href="/services">Packages &amp; pricing</MoreLink>
          <Link
            href="/quote"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
          >
            Get a quote
          </Link>
        </div>
      </Container>
    </section>
  );
}

// Prices show in the visitor's currency: EGP in Egypt, SAR in Saudi Arabia, USD elsewhere.
export default function Services({ compact = false, currency = "EGP" }: { compact?: boolean; currency?: Currency }) {
  if (compact) return <ServicesSummary />;
  return (
    <section id="packages" className="pb-24 md:pb-32">
      <Container>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((s) => {
            const dark = !s.featured;
            return (
              <article
                key={s.title}
                className={`relative flex flex-col rounded-3xl border p-7 sm:p-8 ${
                  dark
                    ? "border-white/10 bg-white/[0.02]"
                    : "border-white bg-white text-black"
                }`}
              >
                {s.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-black px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white sm:left-8">
                    Most chosen
                  </span>
                )}

                <h3 className="font-syne text-2xl font-bold">{s.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-700"}`}>
                  {s.description}
                </p>

                <div className="mt-8">
                  <p className={`text-[11px] uppercase tracking-[0.25em] ${dark ? "text-zinc-500" : "text-zinc-600"}`}>
                    Starting from
                  </p>
                  <p className="font-syne mt-2 flex items-baseline gap-2">
                    <span className="text-5xl font-bold tracking-tight">{formatPackagePrice(s.slug, currency)}</span>
                    <span className={`text-sm font-semibold ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
                      {currency}
                    </span>
                  </p>
                  <p className={`mt-1 text-xs ${dark ? "text-zinc-500" : "text-zinc-600"}`}>
                    {s.timeline}
                  </p>
                </div>

                <ul className={`mt-8 flex-1 space-y-3 border-t pt-6 text-sm ${dark ? "border-white/10 text-zinc-300" : "border-black/10 text-zinc-800"}`}>
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className={dark ? "text-zinc-500" : "text-zinc-400"}>
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={quoteLink(s.slug)}
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    dark
                      ? "border border-white/20 text-white hover:border-white/60"
                      : "bg-black text-white hover:bg-zinc-800"
                  }`}
                >
                  Get a quote
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
