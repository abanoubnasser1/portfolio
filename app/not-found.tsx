import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Error 404</p>
      <h1 className="font-syne mt-4 text-[clamp(2.5rem,7vw,5rem)] font-bold leading-none text-white">
        Page not found
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400">
        The page you&apos;re looking for has moved or never existed.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
        >
          Back home
        </Link>
        <Link
          href="/#work"
          className="rounded-full border border-white/20 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/50"
        >
          View work
        </Link>
      </div>
    </main>
  );
}
