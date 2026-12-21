import { ArrowUpRight, Check } from "lucide-react";

const principles = ["Clear communication", "Thoughtful problem-solving", "Responsive by default", "Quality-focused delivery"];

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#20232a] p-8 sm:p-10">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#e44747]/10 blur-3xl" />
          <div className="relative">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[.14em] text-[#e44747]">THE APPROACH</div>
            <div className="display-title mt-10 text-5xl font-semibold leading-[.98] tracking-[-.07em] sm:text-6xl">Make it useful.<br /><span className="text-[#e44747]">Make it matter.</span></div>
            <div className="mt-12 border-t border-white/[0.08] pt-5 text-[11px] text-[#858c97]">DESIGN / DEVELOPMENT / DETAIL</div>
          </div>
        </div>
        <div>
          <div className="eyebrow">A little about me</div>
          <h2 className="display-title mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Independent by nature. <span className="accent-text">Collaborative by design.</span></h2>
          <p className="mt-6 text-[13px] leading-7 text-[#a0a5af]">I'm an independent developer interested in the space where creativity and technology meet. I enjoy taking an idea, understanding the problem behind it and turning it into a digital experience people can actually use.</p>
          <p className="mt-4 text-[13px] leading-7 text-[#a0a5af]">Trozzytee is where I bring that approach to businesses, founders and people with ideas worth building.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {principles.map((item) => <div key={item} className="flex items-center gap-2.5 text-[11px] text-[#c2c5cc]"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e44747]/10 text-[#e44747]"><Check size={12} /></span>{item}</div>)}
          </div>
          <a href="#contact" className="mt-9 inline-flex items-center gap-2 text-[12px] font-semibold hover:text-[#e44747]">Get to know my work <ArrowUpRight size={15} className="text-[#e44747]" /></a>
        </div>
      </div>
    </section>
  );
}
