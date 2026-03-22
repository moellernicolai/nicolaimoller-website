import { AnimatedSection } from "./animated-section"

const CAREER_ITEMS = [
  {
    period: "Jan 2025 — Present",
    role: "Chief Product Officer",
    company: "Bulder",
    initials: "B",
    color: "bg-emerald-500/15 text-emerald-400",
    location: "Bergen, Norway",
    description:
      "Leading product management and C-level strategy for Bulder, driving the vision for customer-centric digital banking at scale.",
    tags: ["Product Strategy", "C-Level", "Digital Banking"],
  },
  {
    period: "May 2023 — Jan 2025",
    role: "Head of Product App",
    company: "Bulder",
    initials: "B",
    color: "bg-emerald-500/15 text-emerald-400",
    location: "Bergen, Norway",
    description:
      "Owned the product app experience end-to-end, bridging leadership, design, and engineering to ship digital banking features that customers love.",
    tags: ["Product Leadership", "Mobile App", "Fintech"],
  },
  {
    period: "Dec 2022 — May 2023",
    role: "Head of UX",
    company: "Tryg Norge",
    initials: "TN",
    color: "bg-sky-500/15 text-sky-400",
    location: "Bergen, Norway",
    description:
      "Aligned business goals with UX work and led the design team. Hired, mentored, and retained top design talent while streamlining the UX process for better business outcomes.",
    tags: ["UX Leadership", "Design Ops", "Insurance"],
  },
  {
    period: "Jan 2020 — Dec 2022",
    role: "UX Lead",
    company: "Bulder Bank",
    initials: "BB",
    color: "bg-emerald-500/15 text-emerald-400",
    location: "Bergen, Norway",
    description:
      "Spent 3 years developing digital banking features, leading cross-functional teams with user needs at the forefront. Conducted research, prototyping, and usability testing to deliver intuitive interfaces.",
    tags: ["UX Design", "User Research", "Digital Banking"],
  },
  {
    period: "Aug 2018 — Jan 2020",
    role: "UX Lead / UX Designer",
    company: "Sbanken",
    initials: "S",
    color: "bg-orange-500/15 text-orange-400",
    location: "Bergen, Norway",
    description:
      "Led a team of 10 designers creating innovative digital banking experiences. Spearheaded the redesign of the SMB online banking platform, significantly increasing customer satisfaction and reducing support costs.",
    tags: ["Team Leadership", "SMB Banking", "UX Design"],
  },
  {
    period: "Oct 2015 — Aug 2018",
    role: "Lead UX Designer",
    company: "EG A/S",
    initials: "EG",
    color: "bg-rose-500/15 text-rose-400",
    location: "Aarhus, Denmark",
    description:
      "Drove early-stage development processes from business and user requirements through to launch. Delivered user-friendly experiences using agile methodology with a 360-degree perspective on user needs.",
    tags: ["Agile", "UX Design", "Enterprise Software"],
  },
]

export function Career() {
  return (
    <section id="work" className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="font-mono text-sm tracking-widest uppercase text-primary">
            Career
          </p>
          <div className="mt-4 w-12 h-px bg-primary" />
        </AnimatedSection>

        <div className="mt-16 space-y-0">
          {CAREER_ITEMS.map((item, index) => (
            <AnimatedSection key={`${item.company}-${item.period}`} delay={index * 100}>
              <div className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 py-10 border-t border-border hover:bg-secondary/30 transition-colors -mx-6 px-6">
                {/* Timeline column */}
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                    {item.period}
                  </p>
                </div>

                {/* Content column */}
                <div className="lg:col-span-9">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex items-center gap-2.5 text-sm text-muted-foreground">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded text-[10px] font-bold tracking-tight ${item.color}`}
                    >
                      {item.initials}
                    </span>
                    {item.company}
                    <span className="text-border">{"/"}</span>
                    {item.location}
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono tracking-wide uppercase bg-secondary text-secondary-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
