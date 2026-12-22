import Image from "next/image";
import Container from "@/components/ui/Container";
import { getLatestRelease, tools, type Tool } from "@/lib/tools";

const pixelated = { imageRendering: "pixelated" } as const;

function Visual({ tool }: { tool: Tool }) {
  if (tool.image) {
    return (
      <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-[#333333]">
        {/* unoptimized: resampling would blur the pixel art */}
        <Image
          src={tool.image.src}
          alt={tool.image.alt}
          width={tool.image.width}
          height={tool.image.height}
          unoptimized
          className="h-auto w-full"
        />
      </div>
    );
  }
  // Two screens with the program's icon sitting on the edge between them.
  return (
    <div aria-hidden className="relative flex items-center justify-center rounded-2xl bg-white/[0.03] px-6 py-16 sm:py-24">
      <div className="aspect-[16/10] w-[38%] rounded-l-xl border border-white/25 bg-white/[0.04]" />
      <div className="aspect-[16/10] w-[38%] rounded-r-xl border border-l-0 border-white/25 bg-white/[0.08]" />
      <Image src={tool.icon} alt="" width={96} height={96} className="absolute h-20 w-20 sm:h-24 sm:w-24" />
    </div>
  );
}

async function ToolCard({ tool }: { tool: Tool }) {
  const release = await getLatestRelease(tool);
  const details = [release?.version, release?.size].filter(Boolean).join(" · ");

  return (
    <article
      id={tool.slug}
      className="relative grid scroll-mt-28 grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/30 hover:bg-white/[0.04] sm:p-8 lg:grid-cols-2 lg:gap-12"
    >
      <Visual tool={tool} />

      <div className="flex min-w-0 flex-col lg:py-4">
        <div className="flex items-center gap-4">
          <Image src={tool.icon} alt="" width={56} height={56} unoptimized style={pixelated} className="h-14 w-14" />
          <div className="min-w-0">
            <h2 className="font-syne text-3xl font-bold text-white">
              {/* The whole card opens the tool's page: this link is stretched over it, and Download and GitHub sit
                  above it. A plain <a>, because that page is a static file outside the app's router. */}
              <a
                href={`/${tool.slug}`}
                className="outline-none after:absolute after:inset-0 after:z-[1] after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-white"
              >
                {tool.name}
              </a>
            </h2>
            <p className="mt-1 text-sm text-zinc-400">{tool.tagline}</p>
          </div>
        </div>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300">{tool.description}</p>

        <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300">
          {tool.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden className="text-zinc-500">
                —
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          {release ? (
            <>
              <a
                href={release.url}
                className="relative z-10 inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
              >
                Download<span className="sr-only"> {tool.name}</span>
              </a>
              {details && <span className="text-sm text-zinc-400">{details}</span>}
              <a
                href={`https://github.com/${tool.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 border-b border-white/20 pb-0.5 text-sm text-white transition-colors hover:border-white"
              >
                Source on GitHub
              </a>
            </>
          ) : (
            <span className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Coming soon
            </span>
          )}
        </div>

        <p className="mt-6 max-w-xl text-xs leading-relaxed text-zinc-500">
          {tool.requirements} {release && tool.note}
        </p>
      </div>
    </article>
  );
}

export default function ToolList() {
  return (
    <section className="pb-24 md:pb-32">
      <Container className="space-y-6">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </Container>
    </section>
  );
}
