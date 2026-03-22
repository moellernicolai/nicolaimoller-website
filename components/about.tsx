import { AnimatedSection } from "./animated-section"

export function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Label column */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <p className="font-mono text-sm tracking-widest uppercase text-primary">
                About
              </p>
              <div className="mt-4 w-12 h-px bg-primary" />
            </AnimatedSection>
          </div>

          {/* Content column */}
          <div className="lg:col-span-8">
            <AnimatedSection delay={100}>
              <p className="text-xl md:text-2xl leading-relaxed text-foreground">
                {"I don't build features. I build products that change how people interact with their money."}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                With over a decade in product leadership, I have helped shape digital banking from the inside
                — from strategy through to shipped product. As CPO at Bulder Bank, I lead the vision and execution
                of a new kind of bank: one that puts the customer first, moves fast, and rethinks what a financial
                institution can be.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                {"My work sits at the intersection of product strategy, customer insight, design, and technology. I'm particularly drawn to problems where legacy thinking has created unnecessary complexity — and where clear-headed product thinking can unlock real value for real people."}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <p className="text-3xl font-bold text-foreground">10+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Years in product leadership</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">500K+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Banking customers impacted</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">3</p>
                  <p className="mt-1 text-sm text-muted-foreground">Digital banks built</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
