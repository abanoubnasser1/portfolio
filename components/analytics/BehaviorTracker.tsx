"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/gtag";

const SOCIAL: Record<string, string> = {
  "behance.net": "behance",
  "instagram.com": "instagram",
  "linkedin.com": "linkedin",
};

// Where on the page the link sits: header, menu, footer, or the section's id.
function locationOf(el: Element) {
  if (el.closest("[role='dialog']")) return "mobile_menu";
  if (el.closest("header nav")) return "header";
  if (el.closest("footer")) return "footer";
  return el.closest("section[id]")?.id ?? "page";
}

function trackLink(a: HTMLAnchorElement) {
  const url = new URL(a.href, window.location.href);
  const link_location = locationOf(a);
  const host = url.hostname.replace(/^www\./, "");

  if (url.protocol === "mailto:") return trackEvent("email_click", { link_location });
  // The quote form reports its own WhatsApp button, with the package.
  if (host === "wa.me") return a.dataset.track === "own" ? undefined : trackEvent("whatsapp_click", { link_location });
  if (host === "github.com") {
    const name = /\/releases\//.test(url.pathname) ? "tool_download" : "tool_source_click";
    return trackEvent(name, { tool: url.pathname.split("/")[2], link_location });
  }
  const social = Object.keys(SOCIAL).find((h) => host === h);
  if (social) return trackEvent("social_click", { network: SOCIAL[social], item: url.pathname, link_location });
  if (url.origin !== window.location.origin) return;

  const [first, second] = url.pathname.split("/").filter(Boolean);
  if (first === "quote")
    return trackEvent("quote_cta_click", { package: url.searchParams.get("package") ?? "none", link_location });
  if (first === "ar" || a.dataset.track === "language")
    return trackEvent("language_switch", { to: a.hreflang || "ar", link_location });
  if (first === "work" && second) return trackEvent("project_open", { project: second, link_location });
  if (first === "guidelines") return trackEvent("guidelines_open", { project: second, link_location });
  if (first === "blog" && second && second !== "ar") return trackEvent("blog_open", { post: second, link_location });
  if (["bob", "km", "stay-here", "AdvancedTrackpad", "deb-runner"].includes(first)) return trackEvent("tool_open", { tool: first, link_location });
  if (link_location === "header" || link_location === "mobile_menu")
    return trackEvent("nav_click", { destination: url.pathname, link_location });
}

/**
 * Site-wide behaviour events for Google Analytics: link clicks, how far people
 * scroll, which sections they reach and which FAQs they open. Page views come
 * from Google Analytics itself; the forms send their own events.
 */
export default function BehaviorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a instanceof HTMLAnchorElement && a.href) trackLink(a);
    };
    // "toggle" does not bubble, so listen in the capture phase.
    const onToggle = (e: Event) => {
      const el = e.target;
      if (el instanceof HTMLDetailsElement && el.open && el.dataset.faq)
        trackEvent("faq_open", { question: el.dataset.faq });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  // Per page: scroll depth and sections seen, each reported once.
  useEffect(() => {
    const marks = [25, 50, 75, 90];
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const percent = (window.scrollY / max) * 100;
      while (marks.length && percent >= marks[0]) trackEvent("scroll_depth", { percent: marks.shift() });
    };

    // The page transition needs a moment to put the new page in place.
    let io: IntersectionObserver | undefined;
    const timer = setTimeout(() => {
      window.addEventListener("scroll", onScroll, { passive: true });
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io?.unobserve(entry.target);
            trackEvent("section_view", { section: entry.target.id });
          }),
        // Counts once the section reaches the middle of the screen.
        { rootMargin: "-50% 0px -50% 0px" },
      );
      document.querySelectorAll("main section[id]").forEach((el) => io?.observe(el));
    }, 600);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
