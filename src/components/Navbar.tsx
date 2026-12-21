import { ArrowUpRight } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#17191e]/90 backdrop-blur-xl">
      <nav
        className="container-shell flex h-[76px] items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          className="font-[family-name:var(--font-space)] text-[21px] font-bold tracking-[-0.07em]"
          aria-label="Trozzytee home"
        >
          TROZZYTEE<span className="text-[#e44747]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[12px] font-medium text-[#a5a9b2] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-[12px] font-semibold transition hover:border-[#e44747]/60 hover:bg-[#e44747]/[0.07] sm:inline-flex"
        >
          Start a project <ArrowUpRight size={14} />
        </a>

        {/* Mobile navigation */}
        <MobileMenu />
      </nav>
    </header>
  );
}