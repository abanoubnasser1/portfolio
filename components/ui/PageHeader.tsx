import { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";

// Top of an inner page (Work, Services, About, Contact): eyebrow, title, intro.
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pb-14 pt-28 md:pb-20 md:pt-16">
      <Container>
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-zinc-500">{eyebrow}</p>
        <h1 className="font-syne max-w-5xl text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-white">
          {title}
        </h1>
        {intro && (
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{intro}</p>
        )}
        {children}
      </Container>
    </header>
  );
}

// "See more →" link used at the end of each home-page teaser.
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/60"
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
