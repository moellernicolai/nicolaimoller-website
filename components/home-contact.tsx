import { AnimatedSection } from "./animated-section"

export function HomeContact() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-sm tracking-widest uppercase text-primary mb-6">
                Let&apos;s talk
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight text-foreground">
                Always up for conversations about product, fintech, and building things that matter.
              </h2>
              <p className="mt-8 text-base text-muted-foreground leading-relaxed max-w-lg">
                Whether you&apos;re a founder navigating banking infrastructure, a product leader wanting to compare notes, or just curious — reach out.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="https://www.linkedin.com/in/nicolaimoeller/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wide uppercase hover:opacity-90 transition-opacity"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:moeller.nicolai@gmail.com"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-border hover:border-primary text-sm font-mono tracking-widest uppercase text-muted-foreground hover:text-primary transition-all"
                >
                  Email
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center gap-6">
              <div className="p-6 border border-border">
                <p className="font-mono text-xs tracking-widest uppercase text-primary mb-3">Currently</p>
                <p className="text-sm text-foreground font-semibold">Chief Product Officer</p>
                <p className="text-sm text-muted-foreground">Bulder Bank / Sparebanken Norge</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">Bergen, Norway</p>
              </div>
              <div className="p-6 border border-border">
                <p className="font-mono text-xs tracking-widest uppercase text-primary mb-3">Elsewhere</p>
                <ul className="space-y-2">
                  <li>
                    <a href="https://medium.com/@moeller.nicolai" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                      Medium — Writing ↗
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/nicolaimoeller/" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                      LinkedIn ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
