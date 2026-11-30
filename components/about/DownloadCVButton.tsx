"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/gtag";

export default function DownloadCVButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/cv/Abanoub-Nasser-CV.pdf"
      download
      onClick={() => trackEvent("cv_download")}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white/60 ${className}`}
    >
      Download CV
      <span aria-hidden className="text-sm">↓</span>
    </Link>
  );
}
