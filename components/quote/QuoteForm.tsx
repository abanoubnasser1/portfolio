"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { quotePackages, visibleQuoteFields, type QuoteField } from "@/lib/quote";
import { trackEvent } from "@/lib/gtag";
import { formatPackagePrice, type Currency } from "@/lib/currency";
import Honeypot from "@/components/ui/Honeypot";
import { googleForms, isGoogleFormReady, submitToGoogleForm } from "@/lib/googleForm";

const WHATSAPP_NUMBER = "201094172845";

type Answers = Record<string, string | string[]>;

const asText = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v.join(", ") : (v ?? "").trim();

// The answer to a field, ignoring choices that the selected package hides.
const answerText = (f: QuoteField, answers: Answers) => {
  const v = answers[f.id];
  return Array.isArray(v) && f.options ? asText(v.filter((o) => f.options!.includes(o))) : asText(v);
};

function buildWhatsAppMessage(answers: Answers, fields: QuoteField[]) {
  const lines = fields
    .map((f) => [f.short, answerText(f, answers)] as const)
    .filter(([, v]) => v)
    .map(([label, v]) => `• ${label}: ${v}`);
  return ["Hi Abanoub 👋 I'd like a quote.", "", ...lines].join("\n");
}

const inputClass = (error: boolean) =>
  `w-full min-w-0 rounded-2xl border ${
    error ? "border-red-400/70" : "border-white/15"
  } bg-transparent px-5 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white/50`;

function Choice({
  field,
  value,
  onChange,
}: {
  field: QuoteField;
  value: string | string[] | undefined;
  onChange: (v: string | string[]) => void;
}) {
  const multi = field.type === "multi_choice";
  const selected = multi ? ((value as string[]) ?? []) : [value as string];
  return (
    <div className="flex flex-wrap gap-2">
      {field.options!.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={active}
            onClick={() => {
              if (!multi) return onChange(opt);
              const list = (value as string[]) ?? [];
              onChange(active ? list.filter((o) => o !== opt) : [...list, opt]);
            }}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active
                ? "border-white bg-white text-black"
                : "border-white/15 text-zinc-300 hover:border-white/40"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export default function QuoteForm({ initialPackage, currency = "EGP" }: { initialPackage?: string; currency?: Currency }) {
  const [answers, setAnswers] = useState<Answers>(
    initialPackage ? { package: initialPackage } : {},
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [step, setStep] = useState<"form" | "sending" | "summary">("form");
  const fields = visibleQuoteFields(answers.package as string | undefined, currency);

  // Analytics: which questions get answered, and where people stop.
  const answered = useRef<string[]>([]);
  const finished = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const leadSent = useRef(false); // editing and resending is still one lead
  const packageSlug = quotePackages.find((p) => p.name === answers.package)?.slug ?? "not_sure";

  useEffect(() => {
    const onLeave = () => {
      if (finished.current || !answered.current.length) return;
      finished.current = true;
      trackEvent("quote_abandon", { last_field: answered.current.at(-1), answered: answered.current.length });
    };
    window.addEventListener("pagehide", onLeave);
    return () => {
      window.removeEventListener("pagehide", onLeave);
      onLeave();
    };
  }, []);

  const set = (id: string, v: string | string[]) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    setErrors((e) => e.filter((x) => x !== id));
    if (!answered.current.includes(id)) {
      if (!answered.current.length) trackEvent("quote_start", { currency });
      answered.current.push(id);
      trackEvent("quote_field", { field: id, position: answered.current.length });
    }
  };

  function validate() {
    const missing = fields
      .filter((f) => f.required && !answerText(f, answers))
      .map((f) => f.id);
    const phone = asText(answers.phone).replace(/[^\d+]/g, "");
    if (phone && phone.replace("+", "").length < 8 && !missing.includes("phone")) {
      missing.push("phone");
    }
    return missing;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const missing = validate();
    if (missing.length) {
      setErrors(missing);
      trackEvent("quote_error", { field: missing[0], missing: missing.length });
      document.getElementById(`q-${missing[0]}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const spam = !!trap.current?.value;
    setStep("sending");
    // Saving to Google is best-effort: the WhatsApp message is the main channel.
    if (!spam && isGoogleFormReady(googleForms.quote)) {
      const flat = Object.fromEntries(fields.map((f) => [f.id, answerText(f, answers)]));
      await submitToGoogleForm(googleForms.quote, flat).catch(() => {});
    }
    finished.current = true;
    const lead = { form: "quote", package: packageSlug, currency };
    if (!spam && !leadSent.current) {
      leadSent.current = true;
      trackEvent("quote_submit", {
        ...lead,
        budget: answers.budget,
        timeline: answers.timeline,
        stage: answers.stage,
      });
      trackEvent("generate_lead", lead);
    }
    setStep("summary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (step === "summary") {
    const pkg = quotePackages.find((p) => p.name === answers.package);
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(answers, fields))}`;
    return (
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Almost done</p>
        <h1 className="font-syne mt-3 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-white">
          Here&apos;s your quote request
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Send it on WhatsApp and I&apos;ll reply with a detailed quote, usually within a few hours.
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
          {pkg && (
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-6">
              <p className="font-syne text-2xl font-bold text-white">{pkg.name}</p>
              <p className="text-sm text-zinc-400">
                from <span className="font-syne text-lg font-bold text-white">{formatPackagePrice(pkg.slug, currency)}</span> {currency}
              </p>
            </div>
          )}
          <dl className="space-y-4">
            {fields
              .filter((f) => f.id !== "package" || !pkg)
              .map((f) => {
                const v = answerText(f, answers);
                if (!v) return null;
                return (
                  <div key={f.id} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <dt className="text-xs uppercase tracking-widest text-zinc-500">{f.short}</dt>
                    <dd className="whitespace-pre-line text-sm text-white">{v}</dd>
                  </div>
                );
              })}
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink}
            data-track="own"
            onClick={() => trackEvent("quote_whatsapp_click", { package: packageSlug, currency })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-semibold text-black transition hover:brightness-95"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.2 1.4Z" />
            </svg>
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              trackEvent("quote_edit");
              setStep("form");
            }}
            className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-white/50"
          >
            Edit answers
          </button>
        </div>
        <Link href="/" className="mt-8 inline-block text-xs uppercase tracking-[0.3em] text-zinc-500 hover:text-white">
          ← Back home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-2xl space-y-10">
      <Honeypot ref={trap} />
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">Get a quote</p>
        <h1 className="font-syne text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-white">
          Tell me about your project
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          About 2 minutes. You&apos;ll see a summary, then send it to me on WhatsApp.
        </p>
      </div>

      {fields.map((f) => {
        const error = errors.includes(f.id);
        const v = answers[f.id];
        return (
          <fieldset key={f.id} id={`q-${f.id}`} className="scroll-mt-24">
            <legend className="mb-3 block text-sm font-medium text-white sm:text-base">
              {f.labelEn}
              {f.required && <span className="ml-1 text-red-400">*</span>}
              <span className="font-arabic mt-1 block text-left text-xs text-zinc-500" dir="rtl">
                {f.labelAr}
              </span>
            </legend>

            {f.type === "single_choice" || f.type === "multi_choice" ? (
              <Choice field={f} value={v} onChange={(nv) => set(f.id, nv)} />
            ) : f.type === "long_text" ? (
              <textarea
                rows={4}
                aria-label={f.labelEn}
                value={(v as string) ?? ""}
                onChange={(e) => set(f.id, e.target.value)}
                className={inputClass(error)}
              />
            ) : (
              <input
                type={f.type === "tel" ? "tel" : "text"}
                inputMode={f.type === "tel" ? "tel" : undefined}
                autoComplete={f.id === "name" ? "name" : f.type === "tel" ? "tel" : "off"}
                aria-label={f.labelEn}
                placeholder={f.placeholder}
                value={(v as string) ?? ""}
                onChange={(e) => set(f.id, e.target.value)}
                className={inputClass(error)}
              />
            )}

            {error && (
              <p className="mt-2 text-xs text-red-400">
                {f.id === "phone" && asText(v) ? "Please enter a valid number." : "This field is required."}
              </p>
            )}
          </fieldset>
        );
      })}

      <div className="border-t border-white/10 pt-8">
        <button
          type="submit"
          disabled={step === "sending"}
          className="w-full rounded-full bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200 disabled:opacity-60 sm:w-auto"
        >
          {step === "sending" ? "Preparing…" : "Review my request"}
        </button>
        {errors.length > 0 && (
          <p className="mt-4 text-sm text-red-400">Please complete the highlighted fields.</p>
        )}
      </div>
    </form>
  );
}
