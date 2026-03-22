import { AnimatedSection } from "./animated-section"

const PRINCIPLES = [
  {
    number: "01",
    title: "Customers over stakeholders.",
    body: "Every product decision should start and end with the person using it. If you're not solving a real problem for a real person, you're just shipping features.",
  },
  {
    number: "02",
    title: "Simplicity is a competitive advantage.",
    body: "In banking, complexity is the default. The best product teams ruthlessly remove friction, jargon, and unnecessary steps. Simple is harder — and worth it.",
  },
  {
    number: "03",
    title: "Ship to learn, not to launch.",
    body: "The goal is never the release. It's the insight. Build the smallest thing that teaches you something, then iterate with conviction.",
  },
  {
    number: "04",
    title: "Technology serves strategy.",
    body: "AI, cloud, APIs — these are powerful tools. But technology without clear product thinking is noise. Strategy first. Architecture second.",
  },
  {
    number: "05",
    title: "Culture eats process.",
    body: "The best products come from teams that are empowered, curious, and safe to challenge assumptions. Build the team, and the product follows.",
  },
]

export function Principles() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Label column */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="font-mono text-sm tracking-widest uppercase text-primary">
                Thinking
              </p>
              <div className="mt-4 w-12 h-px bg-primary" />
              <p className="mt-6 text-base text-muted-foreground leading-relaxed">
                A few beliefs that shape how I build products and lead teams.
              </p>
            </AnimatedSection>
          </div>

          {/* Principles list */}
          <div className="lg:col-span-8 space-y-0">
            {PRINCIPLES.map((principle, index) => (
              <AnimatedSection key={principle.number} delay={index * 80}>
                <div className="group py-8 border-t border-border">
                  <div className="flex items-start gap-6">
                    <span className="font-mono text-sm text-primary/50 mt-1 shrink-0">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {principle.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
