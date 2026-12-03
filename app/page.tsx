import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import Projects from "@/components/projects/Projects";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import LogoMarquee from "@/components/clients/LogoMarquee";
import Services from "@/components/services/Services";

// Each section here is a short teaser; the navbar opens its full page.
export default function Home() {
  return (
    <main>
      <Hero />
      <Navbar home />
      <About />
      <Projects limit={4} />
      <Services compact />
      <LogoMarquee />
      <Contact compact />
    </main>
  );
}
