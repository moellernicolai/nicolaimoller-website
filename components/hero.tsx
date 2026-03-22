"use client"

import { ArrowDown } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import IsoLevelWarp from "@/components/ui/isometric-wave-grid-background"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-12">
      {/* Interactive wave grid background */}
      <IsoLevelWarp
        color="100, 50, 180"
        density={50}
        speed={0.8}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center">
        <AnimatedSection>
          <p className="font-mono text-sm tracking-widest uppercase text-primary mb-8">
            Product & Fintech Leadership
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <h1
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-balance"
            style={{
              backgroundImage: "linear-gradient(to bottom, hsl(var(--foreground)) 40%, transparent 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Building the future
            <br />
            of digital banking.
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="mt-10 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            Senior product leader and CPO at Bulder Bank. Building customer-centric
            financial products at the intersection of strategy, design, and technology.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={300}>
          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm tracking-wide uppercase hover:opacity-90 transition-opacity"
            >
              About me
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-sm tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              View work
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </AnimatedSection>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-12 bg-foreground/30 animate-pulse" />
      </div>
    </section>
  )
}
