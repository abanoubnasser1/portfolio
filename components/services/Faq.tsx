import type { FaqItem } from "@/lib/pricingAr";

// Questions that open on click. `data-faq` names the question in Analytics.
export default function Faq({ items, arabic = false }: { items: FaqItem[]; arabic?: boolean }) {
  return (
    <div className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {items.map((f) => (
        <details key={f.q} data-faq={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="text-zinc-500 transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className={`mt-4 text-zinc-400 ${arabic ? "leading-[2]" : "leading-relaxed"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
