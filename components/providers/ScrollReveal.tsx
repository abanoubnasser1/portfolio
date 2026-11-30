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
 * Scroll-linked blur reveal for every text and media element inside <main>
 * and <footer>. Only the outermost match is animated, so nested elements
 * (a <p> inside an <li>) don't blur twice.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const tweens: gsap.core.Tween[] = [];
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
        tweens.push(
          gsap.fromTo(
            el,
            { opacity: 0, filter: "blur(10px)", y: 14 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              ease: "none",
              // clamp() keeps elements near the page bottom from staying half-blurred.
              scrollTrigger: { trigger: el, start: "clamp(top 95%)", end: "clamp(top 70%)", scrub: 0.6 },
            },
          ),
        );
      });
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.set(tweens.flatMap((t) => t.targets() as Element[]), { clearProps: "opacity,filter,transform" });
    };
  }, [pathname]);

  return null;
}
