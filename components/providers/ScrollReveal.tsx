"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    let triggers: ScrollTrigger[] = [];
    let targets: Element[] = [];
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
      triggers = ScrollTrigger.batch(targets, {
        start: "top bottom",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: { amount: Math.min(0.4, batch.length * 0.05) },
            overwrite: true,
          }),
      });
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      triggers.forEach((t) => t.kill());
      gsap.killTweensOf(targets);
      gsap.set(targets, { clearProps: "opacity,filter,transform" });
      triggers = [];
      targets = [];
    };
  }, [pathname]);

  return null;
}
