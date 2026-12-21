import { ArrowDown, ArrowUpRight, Code2, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.06]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-[-220px] h-[620px] w-[620px] rounded-full bg-[#e44747]/[0.09] blur-[130px]" />
      <div className="container-shell relative grid min-h-[690px] items-center gap-16 py-24 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
        <div className="max-w-[680px]">
          <div className="eyebrow">Independent web developer</div>
          <h1 className="display-title mt-7 text-[clamp(3.5rem,7.2vw,6.6rem)] font-semibold leading-[.98]">
            I build digital experiences that <span className="accent-text">move ideas forward.</span>
          </h1>
          <p className="mt-7 max-w-[510px] text-[15px] leading-7 text-[#a7abb4]">
            From business websites to full-stack applications, I turn ideas into thoughtful, functional digital products built around real needs.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="button-primary">Explore my work <ArrowUpRight size={16} /></a>
            <a href="#contact" className="button-secondary">Let's talk <ArrowUpRight size={15} /></a>
          </div>
          <div className="mt-16 flex items-center gap-3 text-[11px] text-[#858a95]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-[#e44747]"><ArrowDown size={13} /></span>
            SCROLL TO EXPLORE
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[470px] lg:ml-auto">
          <div className="absolute -inset-5 rounded-[28px] border border-white/[0.05]" />
          <div className="panel relative overflow-hidden rounded-[20px] p-5 shadow-2xl shadow-black/20 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#e44747] shadow-[0_0_12px_#e44747]" />
                <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[.12em] text-[#a0a5af]">DIGITAL / CRAFT</span>
              </div>
              <Sparkles size={16} className="text-[#e44747]" />
            </div>
            <div className="py-9">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#777e8a]">A SIMPLE PRINCIPLE</div>
              <div className="display-title mt-4 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.04] tracking-[-.06em]">
                Good ideas deserve <span className="text-[#e44747]">great execution.</span>
              </div>
              <p className="mt-4 max-w-[300px] text-[12px] leading-6 text-[#9297a2]">Strategy, design and development working together to make useful things happen.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <Code2 size={17} className="text-[#e44747]" />
                <div className="mt-5 text-[12px] font-semibold">Thoughtful code</div>
                <div className="mt-1 text-[10px] text-[#858b96]">Built to be maintained</div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <Sparkles size={17} className="text-[#e44747]" />
                <div className="mt-5 text-[12px] font-semibold">Intentional design</div>
                <div className="mt-1 text-[10px] text-[#858b96]">Made around people</div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 font-[family-name:var(--font-mono)] text-[9px] tracking-[.1em] text-[#777e89]">
              <span>TROZZYTEE / 001</span><span>IDEAS INTO INTERFACES</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
