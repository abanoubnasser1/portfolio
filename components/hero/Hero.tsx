import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
  return (
    <section data-no-reveal className="relative flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-[1700px] px-6 py-20 sm:px-10 md:px-16 lg:px-24 xl:px-40">
        <h1
          className="
          font-syne
          font-bold
          leading-[0.86]
          tracking-normal
          text-[clamp(2.2rem,8vw,6rem)]
          text-center
        "
        >
          ABANOUB
          <br />
          NASSER
          <span className="sr-only"> — Brand Identity &amp; Website Designer</span>
        </h1>
        <p className="mb-8 text-xs uppercase tracking-[0.25em] text-zinc-400 text-center sm:text-sm sm:tracking-[0.35em]">
          Brand &amp; Website Designer
        </p>
        <p className="mx-auto mt-8 max-w-md text-sm text-center font-syne font-semibold leading-[1.6] tracking-tight sm:max-w-none sm:text-base">
          Turn your business into a Memorable Brand.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-balance text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
          Logos, brand identities, packaging and websites for businesses in Egypt, Saudi Arabia and the Gulf.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="/quote"
            className="rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start your project
          </a>
          <a
            href="#work"
            className="rounded-full border border-white/20 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View work
          </a>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}