import { AnimatedSection } from "./animated-section"

const STATEMENTS = [
  {
    label: "On product",
    headline: "Features are cheap. Products are hard.",
    body: "Most organisations build features. They take orders, ship requirements, and measure success in releases. Building a product means something harder — owning the outcome, not the output. It means asking 'did this actually help someone?' before celebrating a launch.",
  },
  {
    label: "On leadership",
    headline: "The smartest thing you can do as a leader is shut up. Much longer.",
    body: "The direction and the problem should be precise. The success criterion should be measurable. But everything within that — experience, channel, timing, copy, experiment design — belongs to the team. That's where ownership lives. Leaders who fill that space with answers are stealing it.",
  },
  {
    label: "On strategy",
    headline: "Strategy is the art of choosing away — even when it hurts.",
    body: "It's easy to fall for what's visible, nearby, or technically fun. But growth with force requires saying 'this problem matters — this does not.' Every yes is a hundred hidden noes. The discipline to hold that line, especially when everything seems urgent, is the real job.",
  },
  {
    label: "On banking",
    headline: "Traditional banks serve themselves. We serve customers.",
    body: "The Norwegian banking market is full of complexity by design — complexity that protects incumbents, not customers. Bulder's bet is simple: what if a bank worked the way customers actually think about money? Not products, not segments. Just real life.",
  },
]

export function HomeManifesto() {
  return (
    <section id="manifesto" className="py-32 px-6 lg:px-12 bg-secondary/10">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="font-mono text-sm tracking-widest uppercase text-primary">
                What I believe
              </p>
              <div className="mt-4 w-12 h-px bg-primary" />
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                These aren&apos;t borrowed frameworks. They&apos;re lessons from a decade of shipping things that matter — and a few that didn&apos;t.
              </p>
            </AnimatedSection>
          </div>
        </div>

        <div className="space-y-0">
          {STATEMENTS.map((s, i) => (
            <AnimatedSection key={s.label} delay={i * 80}>
              <div className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-12 border-t border-border">
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs tracking-widest uppercase text-primary/60">
                    {s.label}
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                    &ldquo;{s.headline}&rdquo;
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground max-w-2xl">
                    {s.body}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Medium CTA */}
        <AnimatedSection delay={400}>
          <div className="mt-16 pt-12 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-foreground">I write on Medium</p>
              <p className="text-sm text-muted-foreground mt-1">
                On product leadership, organisational design, and building in fintech.
              </p>
            </div>
            <a
              href="https://medium.com/@moeller.nicolai"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-primary hover:text-primary text-sm font-mono tracking-widest uppercase text-muted-foreground transition-all duration-200"
            >
              Read on Medium →
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
