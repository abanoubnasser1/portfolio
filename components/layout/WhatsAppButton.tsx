"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "@/lib/site";

// Desktop only: no floating WhatsApp button on mobile (the user's choice).
// Pages with their own WhatsApp step, where a floating button would pull
// people out of the form.
const HIDDEN_ON = ["/quote", "/questionnaire"];

const isArabicPath = (path: string) =>
  path.endsWith("/ar") || path.startsWith("/services/egypt") || path.startsWith("/services/saudi-arabia");

export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.2 1.4Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const pathname = usePathname() ?? "/";
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const arabic = isArabicPath(pathname);
  const text = arabic
    ? "أهلاً أبانوب، شفت موقعك وعايز أتكلم معاك عن مشروع."
    : "Hi Abanoub, I found your website and I'd like to talk about a project.";

  return (
    <a
      href={`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={arabic ? "تواصل معي على واتساب" : "Chat with me on WhatsApp"}
      className="group fixed bottom-8 right-8 z-50 hidden h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-black shadow-lg shadow-black/40 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:flex"
    >
      <WhatsAppIcon />
      <span className="text-sm font-semibold">{arabic ? "واتساب" : "WhatsApp"}</span>
    </a>
  );
}
