"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL, headerLinks, navLinks, socialLinks } from "@/lib/site";

// The same page in the other language, or the Arabic services page (/ar picks the country).
function languageLink(pathname: string) {
  const blog = pathname.match(/^\/blog(\/[^/]+)??(\/ar)?$/);
  if (blog) {
    const base = `/blog${blog[1] ?? ""}`;
    return blog[2] ? { href: base, lang: "en" } : { href: `${base}/ar`, lang: "ar" };
  }
  if (/^\/services\/(egypt|saudi-arabia)$/.test(pathname)) return { href: "/services", lang: "en" };
  return { href: "/ar", lang: "ar" };
}

function LanguageLink({ pathname, className }: { pathname: string; className: string }) {
  const { href, lang } = languageLink(pathname);
  // A plain <a>: /ar is a redirect, which the app router should not prefetch.
  return (
    <a href={href} hrefLang={lang} lang={lang} data-track="language" className={`${className} ${lang === "ar" ? "font-arabic" : ""}`}>
      {lang === "ar" ? "عربي" : "English"}
    </a>
  );
}

export default function Navbar({ home = false }: { home?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Show the blur only once the header is pinned to the top, so its upper
  // edge never shows while it scrolls up from under the hero.
  useEffect(() => {
    const update = () => {
      const top = headerRef.current?.getBoundingClientRect().top ?? 1;
      setStuck(top <= 0 && window.scrollY > 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflowY = "hidden";
    closeButtonRef.current?.focus();
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        openButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflowY = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Inner pages get a Home link first; the home page doesn't need one.
  const homeLink = { href: "/", label: "Home" };
  const desktopLinks = pathname === "/" ? headerLinks : [homeLink, ...headerLinks];
  const mobileLinks = pathname === "/" ? navLinks : [homeLink, ...navLinks];

  // The homepage renders its own Navbar right after the hero (see app/page.tsx).
  if (pathname === "/" && !home) return null;

  const fade = "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)";

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 hidden w-full md:block">
        {/* Blur that fades out downward, plus a soft dark tint for legibility.
            Hidden until the header is pinned. */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-20 backdrop-blur-[6px] transition-opacity duration-300 ${
            stuck ? "opacity-100" : "opacity-0"
          }`}
          style={{ maskImage: fade, WebkitMaskImage: fade }}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#090909]/85 via-[#090909]/55 to-transparent transition-opacity duration-300 ${
            stuck ? "opacity-100" : "opacity-0"
          }`}
        />

        <nav
          aria-label="Primary"
          className="relative flex h-20 items-center justify-center px-4 lg:gap-2 lg:px-6"
        >
          {desktopLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`font-syne group relative px-2 py-2 text-xs lg:px-4 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)] font-semibold uppercase tracking-[0.18em] transition-colors hover:text-white ${
                  active ? "text-white" : "text-secondary"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-2 -bottom-0.5 lg:inset-x-4 h-px origin-left bg-white transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <div className="ml-3 flex items-center gap-2 xl:absolute xl:right-10 xl:ml-0 xl:gap-4">
            <LanguageLink
              pathname={pathname}
              className="px-2 py-2 text-sm text-secondary transition-colors hover:text-white"
            />
            <Link
              href="/quote"
              className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-zinc-200 lg:px-5"
            >
              Get a quote
            </Link>
          </div>
        </nav>
      </header>

      <button
        ref={openButtonRef}
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-control bg-[#0d0d0d]/80 backdrop-blur md:hidden"
      >
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
          <path d="M1 1H17M1 7H17M1 13H17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#090909] px-6 pb-10 pt-4 md:hidden"
          >
            <div className="flex h-12 items-center justify-end">
              <button
                ref={closeButtonRef}
                onClick={() => {
                  setOpen(false);
                  openButtonRef.current?.focus();
                }}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-control"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M1 1L15 15M1 15L15 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-12 flex flex-col">
              {mobileLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="border-b border-white/10"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-syne flex items-center justify-between py-4 text-3xl font-bold text-white"
                  >
                    {link.label}
                    <span aria-hidden className="text-base text-zinc-600">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 flex items-center gap-3">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-white px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-black"
              >
                Get a quote
              </Link>
              <LanguageLink
                pathname={pathname}
                className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white"
              />
            </div>

            <div className="mt-auto pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-400">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <div className="flex gap-4">
                  {socialLinks.map((s) => (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
