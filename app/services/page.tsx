import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Services from "@/components/services/Services";
import StackingProcess from "@/components/process/StackingProcess";
import Contact from "@/components/contact/Contact";
import { currencyNames } from "@/lib/currency";
import { getVisitorCurrency } from "@/lib/visitorCurrency";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Logo design, brand identity, brand + website and packaging design packages, with clear starting prices.",
  alternates: {
    canonical: "/services",
    languages: { en: "/services", "ar-EG": "/services/egypt", "ar-SA": "/services/saudi-arabia", "x-default": "/services" },
  },
  openGraph: { title: "Services & Pricing | Abanoub Nasser", url: "/services", type: "website" },
};

export default async function ServicesPage() {
  const currency = await getVisitorCurrency();
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Services & pricing"
        intro={`Four clear packages with starting prices in ${currencyNames[currency]}. Every project gets a fixed quote after a short discovery call, so you know the full cost before we start.`}
      />
      <Services currency={currency} />
      <StackingProcess />
      <Contact compact />
    </main>
  );
}
