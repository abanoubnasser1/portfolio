import type { Metadata } from "next";
import Link from "next/link";
import BrandQuestionnaire from "@/components/questionnaire/BrandQuestionnaire";

export const metadata: Metadata = {
  title: "Brand Kick-Off Questionnaire",
  description: "Tell me about your business so we can start your brand project.",
  robots: { index: false, follow: true },
};

export default function QuestionnairePage() {
  return (
    <main className="mx-auto w-full max-w-[1700px] px-6 pb-20 pt-28 sm:px-10 md:px-20 md:pt-16">
      <Link
        href="/"
        className="mb-10 inline-block text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-white md:mb-12"
      >
        ← Back Home
      </Link>

      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">
        Kick-Off Questionnaire
      </p>
      <h1 className="font-syne mb-4 text-[clamp(2rem,5vw,3.5rem)] font-bold text-white">
        Let&apos;s get to know your brand
      </h1>
      <p className="mb-16 max-w-xl text-sm leading-relaxed text-zinc-400">
        5 short sections, about 10 minutes. Your answers come straight to me and
        shape the first concepts.
      </p>

      <BrandQuestionnaire />
    </main>
  );
}
