import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/lib/projects";
import { getCaseStudy } from "@/lib/caseStudies";
import { SITE, breadcrumbs } from "@/lib/seo";
import { showTestimonials, testimonials } from "@/lib/testimonials";
import ProjectPageEffects from "@/components/work/ProjectPageEffects";


export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const cs = getCaseStudy(slug);
  const description = cs?.summary ?? project.description;
  // Small 1200x630 JPG: WhatsApp skips large files, and the originals are up to 3.5 MB.
  const shareImage = `/projects/og/${project.slug}.jpg`;

  return {
    title: `${project.title} — Case Study`,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Abanoub Nasser`,
      description,
      url: `/work/${project.slug}`,
      images: [{ url: shareImage, width: 1200, height: 630, alt: project.title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
      images: [shareImage],
    },
  };
}

const label = "text-[11px] uppercase tracking-[0.3em] text-zinc-500";

function Chapter({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 border-t border-white/10 py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <div className="md:col-span-4">
        <p className={label}>{n}</p>
        <h2 className="font-syne mt-3 text-2xl font-bold text-white md:text-3xl">{title}</h2>
      </div>
      <div className="space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg md:col-span-8">
        {children}
      </div>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const cs = getCaseStudy(slug);
  const [name, subtitle] = project.title.split(" - ");
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const more = projects.filter((p) => p.slug !== slug && p.slug !== next.slug).slice(0, 3);
  const testimonial = showTestimonials && cs?.testimonialId ? testimonials.find((t) => t.id === cs.testimonialId) : undefined;
  const gallery = project.gallery ?? [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: cs?.summary ?? project.description,
    image: `${SITE}${encodeURI(project.image)}`,
    url: `${SITE}/work/${project.slug}`,
    creator: { "@type": "Person", name: "Abanoub Nasser", url: SITE },
    ...(cs?.year ? { dateCreated: cs.year } : {}),
    keywords: project.tags.join(", "),
  };

  return (
    <main>
      <ProjectPageEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([
            schema,
            breadcrumbs([["Home", "/"], ["Work", "/work"], [name, `/work/${project.slug}`]]),
          ]).replace(/</g, "\\u003c") }}
      />

      {/* Intro */}
      <section className="mx-auto w-full max-w-[1700px] px-6 pb-12 pt-28 sm:px-10 md:px-20 md:pb-16 md:pt-16">
        <Link
          href="/work"
          className="mb-10 inline-block text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-white md:mb-12"
        >
          ← All work
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-4 py-1.5 text-[11px] uppercase tracking-widest text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-syne mt-6 text-[clamp(2.6rem,7vw,6.5rem)] font-bold leading-[0.98] tracking-tight text-white">
          {name}
          {subtitle && <span className="block text-zinc-500">{subtitle}</span>}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
          {cs?.summary ?? project.description}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          {project.guidelineSlug && (
            <Link
              href={`/guidelines/${project.guidelineSlug}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
            >
              View brand guidelines
              <span aria-hidden>→</span>
            </Link>
          )}
          <a
            href={project.behanceHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              project.guidelineSlug
                ? "border border-white/20 text-white hover:border-white/60"
                : "bg-white text-black hover:bg-zinc-200"
            }`}
          >
            Full case on Behance
            <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      {/* Cover */}
      <div className="mx-auto w-full max-w-[1700px] px-6 sm:px-10 md:px-20">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-zinc-900">
          <Image
            src={project.image}
            alt={`${project.title} — brand identity by Abanoub Nasser`}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1700px) 1540px, 100vw"
          />
        </div>
      </div>

      {/* Facts */}
      {cs && (
        <section className="mx-auto w-full max-w-[1700px] px-6 py-12 sm:px-10 md:px-20 md:py-16">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <dt className={label}>Client</dt>
              <dd className="mt-2 text-white">{cs.client}</dd>
            </div>
            <div>
              <dt className={label}>Industry</dt>
              <dd className="mt-2 text-white">{cs.industry}</dd>
            </div>
            <div>
              <dt className={label}>Services</dt>
              <dd className="mt-2 text-white">{cs.services.join(", ")}</dd>
            </div>
            <div>
              <dt className={label}>{cs.year || cs.location ? "Details" : "Links"}</dt>
              <dd className="mt-2 text-white">
                {[cs.location, cs.year].filter(Boolean).join(" · ") || (
                  <a href={project.behanceHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    Behance ↗
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </section>
      )}

      {/* Story */}
      {cs && (
        <section className="mx-auto w-full max-w-[1700px] px-6 sm:px-10 md:px-20">
          <Chapter n="01" title="The challenge">
            <p>{cs.challenge}</p>
          </Chapter>

          <div className="border-t border-white/10 py-16 md:py-24">
            <p className={label}>02 · The idea</p>
            <p className="font-syne mt-6 max-w-5xl text-[clamp(1.6rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.01em] text-white">
              {cs.idea}
            </p>
          </div>

          <Chapter n="03" title="The solution">
            {cs.solution.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Chapter>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {cs.highlights.map((h, i) => (
              <div key={h.title} className="bg-[#0b0b0b] p-7 sm:p-8">
                <span className="font-syne text-sm text-zinc-600">0{i + 1}</span>
                <p className="font-syne mt-6 text-xl font-bold text-white">{h.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{h.text}</p>
              </div>
            ))}
          </div>

          {cs.palette && (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {cs.palette.map((c) => (
                <div key={c.hex} className="overflow-hidden rounded-2xl border border-white/10">
                  <div className="h-24" style={{ backgroundColor: c.hex }} />
                  <div className="flex items-center justify-between bg-[#0b0b0b] px-4 py-3 text-xs">
                    <span className="text-white">{c.name}</span>
                    <span className="font-mono text-zinc-500">{c.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Gallery: the designer's own sequence, full width, back to back, no gaps.
          Each image continues the next, so it is never reordered, cropped or
          blur-revealed piece by piece. */}
      {gallery.length > 0 && (
        <section
          data-no-reveal
          aria-label="Project gallery"
          className="mx-auto w-full max-w-[1700px] px-6 py-16 sm:px-10 md:px-20 md:py-24"
        >
          <div className="flex flex-col">
            {gallery.map((img, i) => (
              <div key={img} className="relative w-full overflow-hidden bg-zinc-900">
                <Image
                  src={img}
                  alt={`${project.title} detail ${i + 1}`}
                  width={1600}
                  height={1200}
                  className="h-auto w-full object-contain"
                  sizes="100vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonial + deliverables */}
      {cs && (
        <section className="mx-auto w-full max-w-[1700px] px-6 sm:px-10 md:px-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {testimonial && (
              <figure className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:col-span-7">
                <blockquote className="font-syne text-[clamp(1.3rem,2.2vw,2rem)] font-semibold leading-snug text-white">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-syne font-bold text-white">{testimonial.name}</span>
                  <span className="text-zinc-500"> · {testimonial.role}</span>
                </figcaption>
              </figure>
            )}
            <div className={`rounded-3xl border border-white/10 p-8 sm:p-10 ${testimonial ? "lg:col-span-5" : "lg:col-span-12"}`}>
              <p className={label}>Deliverables</p>
              <ul className={`mt-6 grid gap-3 text-white ${testimonial ? "" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
                {cs.deliverables.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="text-zinc-600">—</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto w-full max-w-[1700px] px-6 py-20 sm:px-10 md:px-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <p className={label}>Your project</p>
            <p className="font-syne mt-3 text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-tight text-white">
              Want a brand like this?
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/quote${cs ? `?package=${cs.quotePackage}` : ""}`}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
            >
              Get a quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/60"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="mx-auto w-full max-w-[1700px] px-6 sm:px-10 md:px-20">
        <Link href={`/work/${next.slug}`} className="group block border-t border-white/10 pt-12">
          <p className={label}>Next project</p>
          <div className="mt-4 flex items-end justify-between gap-6">
            <p className="font-syne text-[clamp(2.2rem,6vw,5.5rem)] font-bold leading-none tracking-tight text-white transition-colors group-hover:text-zinc-400">
              {next.title.split(" - ")[0]}
            </p>
            <span aria-hidden className="font-syne text-4xl text-zinc-500 transition-transform group-hover:translate-x-2 md:text-6xl">
              →
            </span>
          </div>
          <div className="relative mt-8 aspect-[21/9] w-full overflow-hidden rounded-3xl bg-zinc-900">
            <Image
              src={next.image}
              alt={next.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="100vw"
            />
          </div>
        </Link>
      </section>

      {/* More work */}
      <section className="mx-auto w-full max-w-[1700px] px-6 py-20 sm:px-10 md:px-20 md:py-28">
        <p className={`${label} mb-8`}>More work</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {more.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-900">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  sizes="(min-width: 768px) 30vw, 90vw"
                />
              </div>
              <p className="font-syne mt-4 text-lg font-bold text-white">{p.title.split(" - ")[0]}</p>
              <p className="text-sm text-zinc-500">{p.title.split(" - ")[1]}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
