import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-7">
      <div className="container-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="font-[family-name:var(--font-space)] text-[16px] font-bold tracking-[-.07em]">TROZZYTEE<span className="text-[#e44747]">.</span></a>
        <p className="text-[10px] text-[#777e89]">© {new Date().getFullYear()} TrozzyteeServices. Built with intention.</p>
        <a href="#home" className="inline-flex items-center gap-1 text-[10px] text-[#a0a5af] transition hover:text-white">Back to top <ArrowUpRight size={12} /></a>
      </div>
    </footer>
  );
}
