import Container from "@/components/ui/Container";

const experience = [
  {
    years: "2025 — 2026",
    role: "Art Director",
    org: "DRB · Contract, remote",
    text: "Set the visual direction for campaigns and content, guiding designers to keep every piece on brand.",
  },
  {
    years: "2024 — Now",
    role: "Independent Brand Designer",
    org: "Freelance",
    text: "Brand identities, packaging and websites for clients in Egypt and the Gulf, including Al Sultan Omar and Corelink Technologies.",
  },
  {
    years: "2023 — 2024",
    role: "Senior Graphic & Brand Designer",
    org: "Showadz · Saudi agency, Egypt office",
    text: "Led brand and design projects for Saudi and Gulf clients, and trained the agency's junior designers.",
  },
  {
    years: "2021 — 2023",
    role: "Freelance Graphic & Brand Designer",
    org: "Remote",
    text: "Branding and social media design for clients in Egypt, Saudi Arabia and the Gulf.",
  },
  {
    years: "2021",
    role: "Graphic Designer",
    org: "Run Agency",
    text: "The agency's only designer, owning everything from social campaigns to brand identities. Where branding became my focus.",
  },
  {
    years: "2019 — 2020",
    role: "Graphic Designer",
    org: "On Trend Advertising",
    text: "Social media design, plus content writing and campaign ideas.",
  },
  {
    years: "2017 — 2018",
    role: "Graphic Design Intern",
    org: "PMA",
    text: "My first hands-on design experience, where the work started.",
  },
];

const recognition = [
  { title: "Winner", text: "CAT Reloaded Designing Competition (CAT Scope 21)" },
  { title: "2nd of 20+ teams", text: "IEEE Victoris 1.0 Designing Competition" },
  { title: "Jury member", text: "Google Solution Challenge, GDSC Mansoura 2023" },
  { title: "Head of Media", text: "Mansoura Motorsport" },
  { title: "Head of Media", text: "Hult Prize at Mansoura University 2023" },
];

function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-10 text-xs uppercase tracking-[0.4em] text-zinc-500">{children}</h2>;
}

export default function Journey() {
  return (
    <>
      <section className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <Label>Experience</Label>
          <ol className="border-t border-white/10">
            {experience.map((e) => (
              <li
                key={e.role + e.years}
                className="grid grid-cols-1 gap-2 border-b border-white/10 py-8 md:grid-cols-12 md:gap-6"
              >
                <p className="text-sm tabular-nums text-zinc-500 md:col-span-2">{e.years}</p>
                <div className="md:col-span-4">
                  <h3 className="font-syne text-xl font-bold text-white md:text-2xl">{e.role}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{e.org}</p>
                </div>
                <p className="text-base leading-relaxed text-zinc-400 md:col-span-6">{e.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-zinc-800 py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <Label>The engineering side</Label>
              <h3 className="font-syne text-2xl font-bold text-white md:text-3xl">
                B.Sc. Computer &amp; Control Systems Engineering
              </h3>
              <p className="mt-2 text-sm text-zinc-500">Mansoura University · 2019 — 2024</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
                Engineering taught me to start from research, think in systems and test before shipping.
                It&apos;s also why I build the websites I design myself, like this one.
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
                For my graduation project,{" "}
                <a
                  href="https://github.com/HarmWare"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  HarmWare
                </a>
                , a Valeo-sponsored team of seven built a connected vehicle-platooning system on embedded Linux. I led the
                in-vehicle infotainment app.
              </p>
            </div>

            <div>
              <Label>Recognition</Label>
              <ul className="border-t border-white/10">
                {recognition.map((r) => (
                  <li key={r.text} className="flex flex-col gap-1 border-b border-white/10 py-5 sm:flex-row sm:gap-6">
                    <p className="font-syne shrink-0 font-bold text-white sm:w-40">{r.title}</p>
                    <p className="text-zinc-400">{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
