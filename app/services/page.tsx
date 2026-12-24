import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import Services from "@/components/services/Services";
import StackingProcess from "@/components/process/StackingProcess";
import Faq from "@/components/services/Faq";
import Container from "@/components/ui/Container";
import { englishFaq } from "@/lib/faqEn";
import Contact from "@/components/contact/Contact";
import { currencyNames } from "@/lib/currency";
import { getVisitorCurrency } from "@/lib/visitorCurrency";

export const metadata: Metadata = {
  title: "Logo & Brand Identity Design Prices",
  description:
    "Logo design, brand identity, brand + website and packaging design packages, with clear starting prices.",
  alternates: {
    canonical: "/services",
    languages: { en: "/services", "ar-EG": "/services/egypt", "ar-SA": "/services/saudi-arabia", "x-default": "/services" },
  },
  openGraph: { title: "Logo & Brand Identity Design Prices | Abanoub Nasser", url: "/services", type: "website", images: shareImages },
};

export default async function ServicesPage() {
  const currency = await getVisitorCurrency();
  const faq = englishFaq(currency);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        eyebrow="Services"
        title="Services & pricing"
        intro={`Four clear packages with starting prices in ${currencyNames[currency]}. Every project gets a fixed quote after a short discovery call, so you know the full cost before we start.`}
      />
      <Services currency={currency} />
      <StackingProcess />
      <section id="faq" className="border-t border-zinc-800 py-24 md:py-32">
        <Container>
          <h2 className="font-syne mb-12 text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-white">
            Common questions
          </h2>
          <Faq items={faq} />
        </Container>
      </section>
      <Contact compact />
    </main>
  );
}
