import { AnimatedSection } from "./animated-section"

export function Footer() {
  return (
    <footer className="py-20 px-6 lg:px-12 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Left column */}
            <div className="md:col-span-6">
              <p className="text-2xl font-bold text-foreground">
                Nicolai Moller
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                CPO at Bulder Bank / Sparebanken Norge
              </p>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-sm">
                {"Always interested in conversations about product, fintech, and building things that matter. Let's talk."}
              </p>
            </div>

            {/* Right column */}
            <div className="md:col-span-3 md:col-start-8">
              <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Connect
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.linkedin.com/in/nicolaimoller/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:moeller.nicolai@gmail.com"
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    moeller.nicolai@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Navigate
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#about"
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    Career
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {"Nicolai Moller. Built with intention."}
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            nicolaimoller.com
          </p>
        </div>
      </div>
    </footer>
  )
}
