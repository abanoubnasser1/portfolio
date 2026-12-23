import type { Metadata } from "next";
import About from "@/components/about/About";
import Journey from "@/components/about/Journey";
import Testimonials from "@/components/testimonials/Testimonials";
import { showTestimonials } from "@/lib/testimonials";
import LogoMarquee from "@/components/clients/LogoMarquee";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "Abanoub Nasser is a brand designer since 2019 and a Computer & Control Systems engineer, designing identities, packaging and websites.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Abanoub Nasser", url: "/about", type: "profile" },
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
