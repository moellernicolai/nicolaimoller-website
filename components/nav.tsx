"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <Link href="/" className="text-sm font-bold tracking-tight text-foreground hover:text-primary transition-colors">
          NM
        </Link>

        <div className="flex items-center gap-8">
          <a
            href="#about"
            className="hidden sm:inline text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </a>
          <a
            href="#work"
            className="hidden sm:inline text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            Career
          </a>
          <Link
            href="/prototyper"
            className="hidden sm:inline text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            Prototyper
          </Link>
          <a
            href="https://www.linkedin.com/in/nicolaimoller/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono uppercase tracking-widest text-primary hover:text-foreground transition-colors"
          >
            Connect
          </a>
        </div>
      </div>
    </nav>
  )
}
