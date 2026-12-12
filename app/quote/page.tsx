import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/quote/QuoteForm";
import { packageNameFromSlug } from "@/lib/quote";
import { getVisitorCurrency } from "@/lib/visitorCurrency";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Answer a few quick questions and get a quote for your brand or website project.",
  alternates: { canonical: "/quote" },
  robots: { index: false, follow: true },
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { package: pkg } = await searchParams;
  const initialPackage = packageNameFromSlug(typeof pkg === "string" ? pkg : undefined);
  const currency = await getVisitorCurrency();

  return (
    <main className="mx-auto w-full max-w-[1700px] px-6 pb-20 pt-28 sm:px-10 md:px-20 md:pt-16">
      <Link
        href="/services"
        className="mb-10 inline-block text-sm uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-white md:mb-12"
      >
        ← Back to services
      </Link>

      <QuoteForm initialPackage={initialPackage} currency={currency} />
    </main>
  );
}
