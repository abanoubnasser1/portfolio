import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ScrollBlurText, { type ScrollBlurItem } from "@/components/text/ScrollBlurText";
import DownloadCVButton from "@/components/about/DownloadCVButton";
import { MoreLink } from "@/components/ui/PageHeader";

const yearsDesigning = new Date().getFullYear() - 2019;

// Splits a sentence into blur-reveal words; text wrapped in *…* is highlighted.
function toWords(sentence: string): ScrollBlurItem[] {
  let highlight = false;
  return sentence.split(" ").map((raw) => {
    const opens = raw.startsWith("*");
    const closes = raw.endsWith("*") || raw.endsWith("*.");
    if (opens) highlight = true;
    const word = { type: "word" as const, content: raw.replace(/\*/g, ""), className: highlight ? "text-white" : undefined };
    if (closes) highlight = false;
    return word;
  });
}

const stats = [
  { value: `${yearsDesigning}+`, label: "Years designing" },
  { value: "200+", label: "Brands worked with" },
  { value: "50+", label: "Brand identities" },
];

const headline = "A brand designer with an engineer's mind.";
const headlineClass = "font-syne font-bold text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.04] tracking-[-0.02em]";

// Home page: the short intro with a link to /about. On /about (full) the
// headline is the page title and the second paragraph and CV button show.
export default function About({ full = false }: { full?: boolean }) {
  return (
    <section id="about" className={full ? "pb-16 pt-28 md:pb-24 md:pt-16" : "pb-10 pt-24 md:pb-16 md:pt-32"}>
      <Container>
        <p className="mb-10 text-xs uppercase tracking-[0.4em] text-zinc-500 md:mb-14">About</p>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            {full ? (
              <h1 className={headlineClass}>{headline}</h1>
            ) : (
              <ScrollBlurText text={headline} start="start 0.85" end="start 0.45" className={headlineClass} />
            )}

            <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              {full ? (
                <>
                  <p>
                    I&apos;m Abanoub, a brand designer since 2019 and a{" "}
                    <span className="text-white">Computer &amp; Control Systems engineer.</span>
                  </p>
                  <p>
                    That mix shapes how I work: identities built on research and clear systems, and websites I
                    design <span className="text-white">and</span> build myself, so your brand looks the same on a
                    shelf, a screen and a sign.
                  </p>
                </>
              ) : (
                <ScrollBlurText
                  items={toWords("I'm Abanoub, a brand designer since 2019 and a *Computer & Control Systems engineer.*")}
                  start="start 0.9"
                  end="start 0.55"
                />
              )}
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-y border-white/10 py-8 sm:gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-[family-name:var(--font-geist)] text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] text-white tabular-nums">
                    {s.value}
                  </dd>
                  <dd aria-hidden className="mt-2 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
              >
                Start a project
              </Link>
              {full ? <DownloadCVButton /> : <MoreLink href="/about">More about me</MoreLink>}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] sm:max-w-xs lg:max-w-md">
              <Image
                src="/content/profile1.png"
                alt="Abanoub Nasser"
                fill
                priority
                className="object-cover object-bottom"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 320px, 220px"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
