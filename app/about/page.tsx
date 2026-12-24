import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import About from "@/components/about/About";
import Journey from "@/components/about/Journey";
import Testimonials from "@/components/testimonials/Testimonials";
import { showTestimonials } from "@/lib/testimonials";
import LogoMarquee from "@/components/clients/LogoMarquee";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Brand Designer & Engineer in Egypt",
  description:
    "Abanoub Nasser is a brand designer since 2019 and a Computer & Control Systems engineer, designing identities, packaging and websites.",
  alternates: { canonical: "/about" },
  openGraph: { title: "Brand Designer & Engineer in Egypt | Abanoub Nasser", url: "/about", type: "profile", images: shareImages },
};

export default function AboutPage() {
  return (
    <main>
      <About full />
      <Journey />
      {showTestimonials && <Testimonials />}
      <LogoMarquee />
      <Contact compact />
    </main>
  );
}
