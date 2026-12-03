import Link from "next/link";
import Container from "@/components/ui/Container";
import ScrollBlurText from "../text/ScrollBlurText";
import ContactForm from "@/components/contact/ContactForm";
import { EMAIL, WHATSAPP_URL } from "@/lib/site";
import { MoreLink } from "@/components/ui/PageHeader";

const titleClass = "font-syne font-bold text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[1.02] tracking-[-0.02em]";

// compact: the closing call to action on the home page and inner pages.
// Full (on /contact): adds the email details and the message form.
export default function Contact({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="contact"
      className={compact ? "border-t border-zinc-800 py-24 md:py-32" : "pb-24 pt-28 md:pb-32 md:pt-16"}
    >
      <Container>
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-zinc-500">Contact</p>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className={`min-w-0 ${compact ? "lg:col-span-8" : "lg:col-span-6"}`}>
            {compact ? (
              <>
                <ScrollBlurText text="Let's build" end="start 0.7" className={titleClass} />
                <ScrollBlurText text="something remarkable." end="start 0.5" className={`${titleClass} text-zinc-500`} />
              </>
            ) : (
              <h1 className={titleClass}>
                Let&apos;s build <span className="block text-zinc-500">something remarkable.</span>
              </h1>
            )}

            <p className="mt-8 max-w-md text-base leading-relaxed text-zinc-400">
              Tell me about your business and what you need. The fastest way is a
              quick quote request, or message me directly on WhatsApp.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
              >
                Get a quote
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/60"
              >
                <span aria-hidden className="h-2 w-2 rounded-full bg-[#25D366]" />
                WhatsApp me
              </a>
              {compact && <MoreLink href="/contact">Send a message</MoreLink>}
            </div>

            {!compact && (
            <dl className="mt-14 grid max-w-md grid-cols-2 gap-6 border-t border-white/10 pt-8 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${EMAIL}`} className="break-all text-white hover:underline">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Based in</dt>
                <dd className="mt-2 text-white">Egypt · working worldwide</dd>
              </div>
            </dl>
            )}
          </div>

          {!compact && (
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
              <p className="font-syne text-2xl font-bold text-white">Send a message</p>
              <p className="mt-2 text-sm text-zinc-400">For questions or anything that isn&apos;t a quote.</p>
              <ContactForm />
            </div>
          </div>
          )}
        </div>
      </Container>
    </section>
  );
}
