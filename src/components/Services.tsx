import { ArrowUpRight, AppWindow, Code2, LayoutTemplate, Wrench } from "lucide-react";

const services = [
  { icon: LayoutTemplate, title: "Business websites", text: "Professional, responsive websites that explain what you do and make it easy for customers to get in touch." },
  { icon: AppWindow, title: "Web applications", text: "Purpose-built web experiences, from useful internal tools to early-stage product ideas." },
  { icon: Code2, title: "Frontend development", text: "Thoughtful interfaces with accessible interactions, responsive layouts and attention to detail." },
  { icon: Wrench, title: "Website improvements", text: "Updates, new features and practical improvements to help an existing website work better." },
];

export function Services() {
  return (
    <section id="services" className="border-y border-white/[0.06] bg-[#1b1e24] py-24">
      <div className="container-shell">
        <div className="eyebrow">What I can help with</div>
        <div className="mt-5 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="display-title text-4xl font-semibold leading-[1.08] sm:text-5xl">Digital solutions, <span className="accent-text">with purpose.</span></h2>
            <p className="mt-5 max-w-[360px] text-[13px] leading-7 text-[#9297a2]">Whether you're starting from scratch or improving what you already have, the focus stays on making something useful, clear and dependable.</p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-[12px] font-semibold text-white transition hover:text-[#e44747]">Discuss your project <ArrowUpRight size={15} className="text-[#e44747]" /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return <article key={service.title} className="rounded-xl border border-white/[0.07] bg-[#20232a] p-6 transition hover:border-[#e44747]/35">
                <div className="flex items-center justify-between"><Icon size={21} className="text-[#e44747]" /><span className="font-[family-name:var(--font-mono)] text-[10px] text-[#686f7b]">0{index + 1}</span></div>
                <h3 className="mt-8 text-[15px] font-semibold">{service.title}</h3>
                <p className="mt-3 text-[11px] leading-6 text-[#9297a2]">{service.text}</p>
              </article>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
