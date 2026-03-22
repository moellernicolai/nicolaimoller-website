import { ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const PROJECTS = [
  {
    title: "Bulder Bank",
    category: "Digital Banking",
    description:
      "A next-generation challenger bank built from scratch within one of Norway's largest banking groups. Rethinking every touchpoint — from onboarding to daily banking — with a relentless focus on simplicity and customer value.",
    problem: "Traditional banks are slow, complex, and disconnected from how people actually manage their money.",
  },
  {
    title: "AI-Powered Financial Insights",
    category: "AI / Product Innovation",
    description:
      "Designed and shipped an AI-driven insights engine that proactively helps customers understand their spending, saving patterns, and financial health — turning raw transaction data into actionable guidance.",
    problem: "Customers have data, but no insight. Banks have insight, but don't share it.",
  },
  {
    title: "Frictionless Onboarding",
    category: "Customer Experience",
    description:
      "Rebuilt the end-to-end onboarding flow for digital banking, reducing time-to-account from days to under 3 minutes while maintaining full regulatory compliance (KYC/AML).",
    problem: "Opening a bank account felt like filling out a tax return.",
  },
  {
    title: "Product-Led Growth Engine",
    category: "Strategy / Growth",
    description:
      "Established a product-led growth framework across the organization — embedding experimentation, analytics, and customer discovery into the DNA of how the team builds and ships.",
    problem: "Feature factories don't build products people love. Feedback loops do.",
  },
]

export function Projects() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="font-mono text-sm tracking-widest uppercase text-primary">
            Projects & Initiatives
          </p>
          <div className="mt-4 w-12 h-px bg-primary" />
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 100}>
              <div className="group h-full p-8 bg-card border border-border hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-xs tracking-widest uppercase text-primary">
                    {project.category}
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs font-mono tracking-wide uppercase text-muted-foreground mb-2">
                    Problem
                  </p>
                  <p className="text-sm italic text-foreground/70">
                    {`"${project.problem}"`}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
