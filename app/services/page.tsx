import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Services from "@/components/services/Services";
import StackingProcess from "@/components/process/StackingProcess";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Logo design, brand identity, brand + website and packaging design packages, with starting prices in Egyptian Pounds.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services & Pricing | Abanoub Nasser", url: "/services", type: "website" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Services & pricing"
        intro="Four clear packages with starting prices in Egyptian Pounds. Every project gets a fixed quote after a short discovery call, so you know the full cost before we start."
      />
      <Services />
      <StackingProcess />
      <Contact compact />
    </main>
  );
}
