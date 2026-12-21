import { ArrowUpRight, Blocks, Building2, CalendarDays } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "BUSINESS WEBSITE / CONCEPT",
    title: "Built on trust.",
    description: "A confident digital presence for a local trades business, designed to turn visits into genuine enquiries.",
    icon: Building2,
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    tone: "from-[#3a2528] via-[#27232a] to-[#20232a]",
    label: "Trades & construction",
  },
  {
    number: "02",
    category: "SERVICE WEBSITE / CONCEPT",
    title: "A better kind of booking.",
    description: "A polished salon experience bringing services, pricing and appointment enquiries together in one place.",
    icon: CalendarDays,
    tags: ["Next.js", "Responsive UI", "Forms"],
    tone: "from-[#33272c] via-[#28232b] to-[#20232a]",
    label: "Beauty & wellness",
  },
  {
    number: "03",
    category: "WEB APPLICATION / CONCEPT",
    title: "Clarity at a glance.",
    description: "A focused dashboard concept exploring useful workflows, clear data and a calm interface for growing teams.",
    icon: Blocks,
    tags: ["React", "TypeScript", "Database"],
    tone: "from-[#242d39] via-[#242630] to-[#20232a]",
    label: "SaaS & applications",
  },
];

export function Projects() {
  return (
    <section id="work" className="section-pad">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="eyebrow">Selected work</div>
            <h2 className="display-title mt-5 text-4xl font-semibold sm:text-5xl">Ideas, made <span className="accent-text">real.</span></h2>
          </div>
          <p className="max-w-[350px] text-[13px] leading-6 text-[#9297a2]">A growing collection of web experiences, experiments and digital products.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article key={project.number} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#20232a] transition duration-300 hover:-translate-y-1 hover:border-[#e44747]/35">
                <div className={`relative flex h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${project.tone}`}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-black/20 text-[#e44747] shadow-2xl backdrop-blur-sm transition duration-300 group-hover:scale-105">
                    <Icon size={34} strokeWidth={1.4} />
                  </div>
                  <span className="absolute left-5 top-5 font-[family-name:var(--font-mono)] text-[10px] text-white/50">PROJECT / {project.number}</span>
                  <span className="absolute bottom-5 right-5 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] tracking-wide text-white/70">CONCEPT PROJECT</span>
                </div>
                <div className="p-6">
                  <div className="font-[family-name:var(--font-mono)] text-[9px] tracking-[.1em] text-[#e44747]">{project.category}</div>
                  <h3 className="display-title mt-3 text-[25px] font-semibold tracking-[-.045em]">{project.title}</h3>
                  <p className="mt-3 min-h-[72px] text-[12px] leading-6 text-[#999faa]">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="rounded-md border border-white/[0.08] px-2.5 py-1.5 text-[9px] text-[#aeb2bb]">{tag}</span>)}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[11px] text-[#777e89]">
                    <span>{project.label}</span><ArrowUpRight size={15} className="text-[#e44747]" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
