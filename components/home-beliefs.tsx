import { AnimatedSection } from "./animated-section"

const BELIEFS = [
  {
    id: "01",
    no: "KUNDEBESATT",
    en: "Customer-Obsessed",
    body: "Every product decision starts and ends with the person using it. Not the segment, not the persona — the actual human trying to do something with their money. If you can't articulate the real problem you're solving, you're not ready to build.",
    accent: "from-violet-500/20 to-violet-500/5",
  },
  {
    id: "02",
    no: "GJØR FOLK RÅ",
    en: "Make People Capable",
    body: "The best financial product isn't one that makes customers dependent on you — it's one that makes them feel powerful. Financially capable. In control. Mastery is the goal, not engagement metrics. When people feel strong, they stay.",
    accent: "from-indigo-500/20 to-indigo-500/5",
  },
  {
    id: "03",
    no: "HARDT FOKUS",
    en: "Hard Focus",
    body: "8 people who shout versus 1 who rows. The discipline of focus is the hardest and most underrated skill in product organisations. Have we said no to enough things? Are we disciplined enough when everything seems exciting? Focus is a competitive advantage.",
    accent: "from-blue-500/20 to-blue-500/5",
  },
]

export function HomeBeliefs() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-16">
          <div className="lg:col-span-12">
            <AnimatedSection>
              <p className="font-mono text-sm tracking-widest uppercase text-primary">
                Operating principles
              </p>
              <div className="mt-4 w-12 h-px bg-primary" />
              <p className="mt-6 text-muted-foreground text-sm max-w-lg">
                Bulder runs on three principles. So do I. They&apos;re not slogans — they&apos;re the filter every real decision goes through.
              </p>
            </AnimatedSection>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BELIEFS.map((b, i) => (
            <AnimatedSection key={b.id} delay={i * 120}>
              <div className={`h-full p-8 bg-gradient-to-b ${b.accent} border border-border hover:border-primary/40 transition-all duration-300 group`}>
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono text-xs text-primary/50">{b.id}</span>
                </div>
                <p className="font-mono text-xs tracking-widest uppercase text-primary mb-2">
                  {b.no}
                </p>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {b.en}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {b.body}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
