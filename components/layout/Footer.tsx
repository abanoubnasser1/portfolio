import Link from "next/link";
import { quotePackages } from "@/lib/quote";
import { EMAIL, navLinks, socialLinks } from "@/lib/site";

const heading = "mb-5 text-[11px] uppercase tracking-[0.3em] text-zinc-500";
const link = "w-fit text-sm text-zinc-300 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070707]">
      <div className="mx-auto w-full max-w-[1700px] px-6 pt-16 sm:px-8 md:px-12 md:pt-24 lg:px-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="font-syne text-xl font-bold text-white">
              Abanoub Nasser
            </Link>
            <p lang="ar" dir="rtl" className="mt-1 w-fit font-arabic text-sm text-zinc-500">
              أبانوب ناصر · مصمم هوية بصرية ومواقع
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Brand identities, packaging and websites for businesses that want
              to be remembered.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-sm text-white transition-colors hover:border-white"
            >
              {EMAIL}
              <span aria-hidden>↗</span>
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="md:col-span-2">
            <p className={heading}>Navigate</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="md:col-span-2">
            <p className={heading}>Services</p>
            <ul className="flex flex-col gap-3">
              {quotePackages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/quote?package=${p.slug}`} className={link}>
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="mt-2 border-t border-white/10 pt-4">
                <Link href="/services/egypt" hrefLang="ar-EG" lang="ar" className={`${link} block font-arabic`}>
                  الأسعار في مصر
                </Link>
              </li>
              <li>
                <Link href="/services/saudi-arabia" hrefLang="ar-SA" lang="ar" className={`${link} block font-arabic`}>
                  الأسعار في السعودية
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-span-2 md:col-span-3">
            <p className={heading}>Connect</p>
            <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3 text-sm"
                  >
                    <span className="text-white">{s.label}</span>
                    <span className="flex items-center gap-2 text-zinc-500 transition-colors group-hover:text-white">
                      {s.handle}
                      <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p>© {new Date().getFullYear()} Abanoub Nasser. All rights reserved.</p>
          <p>Designed &amp; built in Egypt</p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden className="pointer-events-none select-none">
        <p
          className="font-syne -mb-[0.18em] whitespace-nowrap text-center text-[clamp(3rem,13.5vw,15rem)] font-extrabold leading-none tracking-[-0.03em] text-transparent"
          style={{
            backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.16), rgba(255,255,255,0.02))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          ABANOUB NASSER
        </p>
      </div>
    </footer>
  );
}
