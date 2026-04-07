import { AnimatedSection } from "./animated-section"

const ITEMS = [
  {
    tag: "Conference founder",
    title: "Volum",
    description:
      "A free tech, design, and branding conference I co-founded in Bergen. 1,000+ attendees, no bullshit, open to everyone. Because good ideas shouldn't have a ticket price.",
    meta: "Bergen · Annual",
    href: null,
  },
  {
    tag: "Speaker",
    title: "Y Oslo — Shape Up",
    description:
      "Presented at Y Oslo alongside Ryan Singer, creator of Shape Up methodology. On how Bulder uses six-week cycles, appetite over estimates, and bets instead of backlogs.",
    meta: "Oslo · 2024",
    href: null,
  },
  {
    tag: "Writer",
    title: "Medium",
    description:
      "I write about product leadership, organisational design, and the messy reality of building in fintech. Most recent: \"The smartest thing you can do as a leader is shut up. Much longer.\"",
    meta: "@moeller.nicolai",
    href: "https://medium.com/@moeller.nicolai",
  },
  {
    tag: "Event",
    title: "Bulder Undergrunn",
    description:
      "An underground AI hackathon concept — hustlers who ship, hackers who cut friction, slightly crazy people solving real customer problems in a garage. Because good products aren't built in boardrooms.",
    meta: "Bergen · 2026",
    href: null,
  },
]

export function HomeBeyond() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-secondary/10">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="font-mono text-sm tracking-widest uppercase text-primary">
            Beyond the day job
          </p>
          <div className="mt-4 w-12 h-px bg-primary" />
          <p className="mt-6 text-sm text-muted-foreground max-w-lg">
            The things I build when I&apos;m not building Bulder.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ITEMS.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 80}>
              <div className="group h-full p-8 border border-border hover:border-primary/30 transition-all duration-300">
                <p className="font-mono text-xs tracking-widest uppercase text-primary mb-6">
                  {item.tag}
                </p>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground/60">
                    {item.meta}
                  </span>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs tracking-widest uppercase text-primary hover:text-foreground transition-colors"
                    >
                      Read →
                    </a>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
