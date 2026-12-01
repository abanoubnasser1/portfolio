"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

// Elements that blur in as they scroll into view, site-wide.
const TARGETS = [
  "h1", "h2", "h3", "h4", "p", "li", "dt", "dd", "blockquote", "figcaption",
  "legend", "label", "time", "table", "pre", "img", "video",
  "a[class*='rounded-full']", "button[type='submit']", "input", "textarea",
].join(",");

// Never animate these, or anything inside them.
const SKIP = [
  "[data-blur-text]",  // already revealed word by word
  "[data-no-reveal]",
  "header",
  "[role='dialog']",
  "[aria-hidden='true']",
].join(",");

/**
 * Blur reveal for every text and media element inside <main> and <footer>.
 * When an element enters the viewport it plays a short reveal to fully sharp,
 * once, so nothing is ever left half-blurred while someone is reading.
 * Elements entering together are staggered. Only the outermost match is
 * animated, so nested elements (a <p> inside an <li>) don't blur twice.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Home page only: inner pages (blog, work, guidelines, forms) stay static.
    if (pathname !== "/") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targets: Element[] = [];
    let pending = new Set<Element>();
    let onScroll: (() => void) | null = null;
    // Wait for the page transition to render the new route.
    const timer = setTimeout(() => {
      const roots = document.querySelectorAll("main, footer");
      const candidates = new Set<Element>();
      roots.forEach((root) => root.querySelectorAll(TARGETS).forEach((el) => candidates.add(el)));

      candidates.forEach((el) => {
        if (el.closest(SKIP)) return;
        // Skip if an ancestor is also being revealed.
        let parent = el.parentElement;
        while (parent) {
          if (candidates.has(parent) && !parent.closest(SKIP)) return;
          parent = parent.parentElement;
        }
        // Already on screen (or scrolled past) when the page opens: leave it sharp.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        targets.push(el);
      });

      gsap.set(targets, { opacity: 0, filter: "blur(10px)", y: 14 });
      pending = new Set(targets);

      // Reveal everything that has reached the screen or been scrolled past.
      // Checking real positions on every scroll means layout shifts (late
      // images) and big jumps (anchor links, End key) can never leave an
      // element hidden.
      const reveal = () => {
        if (!pending.size) return;
        const entering: Element[] = [];
        pending.forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) entering.push(el);
        });
        if (!entering.length) return;
        entering.forEach((el) => pending.delete(el));
        gsap.to(entering, {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: { amount: Math.min(0.4, entering.length * 0.05) },
          overwrite: true,
        });
      };
      // Called straight from the scroll event: only cheap position reads, and
      // it never depends on animation frames being delivered.
      onScroll = reveal;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      reveal();
    }, 500);

    return () => {
      clearTimeout(timer);
      if (onScroll) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      pending.clear();
      gsap.killTweensOf(targets);
      gsap.set(targets, { clearProps: "opacity,filter,transform" });
      targets = [];
    };
  }, [pathname]);

  return null;
}
