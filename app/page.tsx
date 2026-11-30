import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import Projects from "@/components/projects/Projects";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import LogoMarquee from "@/components/clients/LogoMarquee";
import Testimonials from "@/components/testimonials/Testimonials";
import Services from "@/components/services/Services";
import StackingProcess from "@/components/process/StackingProcess";

export default function Home() {
  return (
    <main>
      <Hero />
      <Navbar home />
      <About />
      <Projects />
      <Services />
      <StackingProcess />
      <Testimonials />
      <LogoMarquee />
      <Contact />
    </main>
  );
}
