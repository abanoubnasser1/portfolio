import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownProps {
  content: string;
  lang?: "en" | "ar";
}

// Article typography for blog posts. Body and headings share one clean sans
// (Geist for English, IBM Plex Sans Arabic for Arabic); Syne is kept for the page title only.
export default function Markdown({ content, lang = "en" }: MarkdownProps) {
  const ar = lang === "ar";
  const body = `text-[17px] md:text-[18px] text-zinc-300 ${ar ? "leading-[2]" : "leading-[1.8]"}`;
  const linkClass =
    "font-medium text-white underline decoration-[#d8c3a5]/60 decoration-1 underline-offset-[5px] transition-colors hover:decoration-white";

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h2 className="mb-6 mt-16 text-3xl font-semibold tracking-tight text-white md:text-4xl">{children}</h2>
        ),
        h2: ({ children }) => (
          <h2
            className={`mb-5 mt-16 text-[26px] font-semibold text-white md:text-[30px] ${
              ar ? "leading-snug" : "leading-tight tracking-tight"
            }`}
          >
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="mb-4 mt-10 text-xl font-semibold text-white md:text-[22px]">{children}</h3>
        ),

        p: ({ children }) => <p className={`mb-6 ${body}`}>{children}</p>,

        ul: ({ children }) => (
          <ul className={`mb-8 list-disc space-y-2.5 ps-6 marker:text-[#d8c3a5] ${body}`}>{children}</ul>
        ),
        ol: ({ children }) => (
          <ol
            className={`mb-8 list-decimal space-y-2.5 ps-6 marker:font-semibold marker:text-[#d8c3a5] ${body}`}
          >
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="ps-1.5">{children}</li>,

        strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
        em: ({ children }) => <em className={ar ? "not-italic text-white" : "italic text-zinc-100"}>{children}</em>,

        img: ({ src, alt }) => (
          <span className="my-12 block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={typeof src === "string" ? src : undefined}
              alt={alt ?? ""}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </span>
        ),

        table: ({ children }) => (
          <div className="my-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full min-w-[560px] border-collapse text-start text-[15px] leading-relaxed md:text-base">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => <thead className="bg-white/[0.04]">{children}</thead>,
        th: ({ children }) => (
          <th
            className={`px-5 py-4 text-start align-bottom first:whitespace-nowrap font-medium text-zinc-400 ${
              ar ? "text-sm" : "text-xs uppercase tracking-[0.12em]"
            }`}
          >
            {children}
          </th>
        ),
        tr: ({ children }) => <tr className="border-t border-white/10 first:border-t-0">{children}</tr>,
        td: ({ children }) => (
          <td className="px-5 py-4 align-top text-zinc-300 first:whitespace-nowrap first:font-medium first:text-white">{children}</td>
        ),

        blockquote: ({ children }) => (
          <blockquote
            className={`my-12 border-s-2 border-[#d8c3a5] ps-6 font-medium [&_p]:m-0 [&_p]:text-xl [&_p]:text-white md:[&_p]:text-2xl [&_strong]:font-medium ${
              ar ? "[&_p]:leading-relaxed" : "[&_p]:leading-snug"
            }`}
          >
            {children}
          </blockquote>
        ),

        hr: () => <hr className="my-14 border-white/10" />,

        a: ({ href, children }) =>
          href?.startsWith("/") ? (
            <Link href={href} className={linkClass}>
              {children}
            </Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {children}
            </a>
          ),

        code: ({ children }) => <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]">{children}</code>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
