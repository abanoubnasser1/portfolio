import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Services from "@/components/services/Services";
import StackingProcess from "@/components/process/StackingProcess";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Logo design, brand identity, brand + website and packaging design packages, with starting prices in Egyptian Pounds.",
  alternates: {
    canonical: "/services",
    languages: { en: "/services", "ar-EG": "/services/egypt", "ar-SA": "/services/saudi-arabia", "x-default": "/services" },
  },
  openGraph: { title: "Services & Pricing | Abanoub Nasser", url: "/services", type: "website" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Services & pricing"
        intro="Four clear packages with starting prices in Egyptian Pounds. Every project gets a fixed quote after a short discovery call, so you know the full cost before we start."
      >
        <p lang="ar" dir="rtl" className="mt-6 flex w-fit flex-wrap gap-x-4 gap-y-2 font-arabic text-sm text-zinc-500">
          <span>بالعربي:</span>
          <Link href="/services/egypt" hrefLang="ar-EG" className="text-zinc-300 underline underline-offset-4 hover:text-white">
            الأسعار في مصر
          </Link>
          <Link href="/services/saudi-arabia" hrefLang="ar-SA" className="text-zinc-300 underline underline-offset-4 hover:text-white">
            الأسعار في السعودية
          </Link>
        </p>
      </PageHeader>
      <Services />
      <StackingProcess />
      <Contact compact />
    </main>
  );
}
