import Container from "@/components/ui/Container";
import ScrollBlurText from "@/components/text/ScrollBlurText";

const steps = [
  {
    number: "01",
    title: "Brief & Discovery",
    duration: "Week 1",
    description:
      "A kick-off questionnaire and call to understand your business, audience, competitors and goals.",
  },
  {
    number: "02",
    title: "Concept Development",
    duration: "Week 1–2",
    description:
      "I explore directions and present a strong concept grounded in your brand's personality and market position.",
  },
  {
    number: "03",
    title: "Refinement",
    duration: "Week 2–3",
    description:
      "We refine the chosen direction together, with clear revision rounds, until every detail feels right.",
  },
  {
    number: "04",
    title: "Delivery & Guidelines",
    duration: "Final week",
    description:
      "You receive organized source files and brand guidelines, ready to use across every platform.",
  },
];

export default function StackingProcess() {
  return (
    <section id="process" className="border-t border-zinc-800 py-24 md:py-32">
      <Container>
        <div className="mb-14 md:mb-20">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            Process
          </p>
          <ScrollBlurText
              as="h2"
              text="A clear path from brief to brand."
              start="start 0.92"
              end="start 0.6"
              className="font-syne max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.02] text-white"
            />
        </div>

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="group relative flex flex-col bg-[#0b0b0b] p-7 transition-colors duration-500 hover:bg-[#111] sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="font-syne text-6xl font-bold text-white/10 transition-colors duration-500 group-hover:text-white/25">
                  {step.number}
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  {step.duration}
                </span>
              </div>
              <h3 className="font-syne mt-10 text-2xl font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
