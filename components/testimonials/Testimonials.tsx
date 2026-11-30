import Image from "next/image";
import ScrollBlurText from "@/components/text/ScrollBlurText";
import Container from "@/components/ui/Container";
import { testimonials, type Testimonial } from "@/lib/testimonials";

function Person({ t }: { t: Testimonial }) {
  return (
    <div className="flex items-center gap-3">
      {t.avatar ? (
        <div className="relative h-11 w-11 overflow-hidden rounded-full bg-zinc-800">
          <Image src={t.avatar} alt={t.name} fill sizes="44px" className="object-cover" />
        </div>
      ) : (
        <div className="font-syne flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-sm font-bold text-white">
          {t.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)}
        </div>
      )}
      <div>
        <p className="font-syne text-sm font-bold text-white">{t.name}</p>
        <p className="text-xs text-zinc-500">{t.role}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section id="testimonials" className="border-t border-zinc-800 py-24 md:py-32">
      <Container>
        <div className="mb-14 md:mb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            What Clients Say
          </p>
          <ScrollBlurText
              as="h2"
              text="Trusted by founders & teams."
              start="start 0.92"
              end="start 0.6"
              className="font-syne max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-white"
            />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {featured && (
            <figure className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:col-span-3">
              <span
                aria-hidden
                className="font-syne pointer-events-none absolute -top-10 right-6 text-[14rem] leading-none text-white/[0.05]"
              >
                &rdquo;
              </span>
              <blockquote className="font-syne relative text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-snug text-white">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-12">
                <Person t={featured} />
              </figcaption>
            </figure>
          )}

          <div className="grid grid-cols-1 gap-5 lg:col-span-2">
            {rest.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 p-7 sm:p-8"
              >
                <blockquote className="text-base leading-relaxed text-zinc-300">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <Person t={t} />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
