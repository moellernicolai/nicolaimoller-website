"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"

export function HomeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animFrame: number
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const cols = 18
      const rows = 10
      const cellW = w / cols
      const cellH = h / rows

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * cellW
          const y = r * cellH
          const dist = Math.sqrt((c - cols / 2) ** 2 + (r - rows / 2) ** 2)
          const wave = Math.sin(dist * 0.6 - t * 1.2) * 0.5 + 0.5
          const alpha = wave * 0.18

          ctx.beginPath()
          ctx.arc(x, y, 1.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(120, 80, 220, ${alpha})`
          ctx.fill()
        }
      }
      t += 0.02
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60"
        aria-hidden
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        {/* Label */}
        <p className="font-mono text-xs tracking-widest uppercase text-primary mb-10 opacity-0 animate-[fadeInUp_0.6s_ease_0.1s_forwards]">
          Nicolai Møller — CPO · Fintech · Bergen
        </p>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-balance opacity-0 animate-[fadeInUp_0.7s_ease_0.2s_forwards]">
          <span className="text-foreground">Banking doesn&apos;t have</span>
          <br />
          <span
            style={{
              backgroundImage: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            to be boring.
          </span>
        </h1>

        {/* Subline */}
        <p className="mt-10 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-xl opacity-0 animate-[fadeInUp_0.7s_ease_0.35s_forwards]">
          I&apos;m Nicolai — CPO at{" "}
          <a
            href="https://bulder.no"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors underline underline-offset-4 decoration-primary/40"
          >
            Bulder Bank
          </a>
          . I build products that change how people relate to their money — and lead teams that dare to choose away.
        </p>

        {/* CTAs */}
        <div className="mt-14 flex flex-wrap items-center gap-5 opacity-0 animate-[fadeInUp_0.7s_ease_0.5s_forwards]">
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground text-sm font-semibold tracking-wide uppercase hover:opacity-90 transition-opacity"
          >
            My thinking
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-sm font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Career ↓
          </a>
          <Link
            href="/prototyper"
            className="inline-flex items-center gap-2 text-sm font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Prototyper →
          </Link>
        </div>

        {/* Quick stats */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-sm opacity-0 animate-[fadeInUp_0.7s_ease_0.65s_forwards]">
          {[
            { n: "10+", label: "år i product" },
            { n: "#1", label: "kundetilfredshet NO" },
            { n: "1K+", label: "Volum-deltagere" },
          ].map(({ n, label }) => (
            <div key={label} className="border-l border-primary/30 pl-4">
              <p className="text-2xl font-black text-foreground">{n}</p>
              <p className="text-xs font-mono text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-14 bg-foreground/40 animate-pulse" />
      </div>
    </section>
  )
}
