import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import Projects from "@/components/projects/Projects";
import LogoMarquee from "@/components/clients/LogoMarquee";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Brand Identity & Packaging Portfolio",
  description:
    "Brand identity, packaging and website case studies by Abanoub Nasser, for clients in Egypt and the Gulf.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Brand Identity & Packaging Portfolio | Abanoub Nasser", url: "/work", type: "website", images: shareImages },
};

export default function WorkPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Work"
        title="Brands built around one clear idea."
        intro="Selected identity, packaging and web projects. Open any of them for the full story: the challenge, the idea behind the mark, and how it came to life."
      />
      <Projects />
      <LogoMarquee />
      <Contact compact />
    </main>
  );
}
