
import { ArrowUpRight, Mail } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-[#1b1e24] py-24"
    >
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#20232a] px-7 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-24 -top-36 h-96 w-96 rounded-full bg-[#e44747]/10 blur-[100px]" />

          <div className="relative max-w-[690px]">
            <div className="eyebrow">Have something in mind?</div>

            <h2 className="display-title mt-6 text-5xl font-semibold leading-[1.02] sm:text-7xl">
              Let's make your next idea{" "}
              <span className="accent-text">happen.</span>
            </h2>

            <p className="mt-6 max-w-[470px] text-[13px] leading-7 text-[#a0a5af]">
              Tell me a little about what you're looking to build. Whether
              it's a website, an application or an idea you're still shaping,
              let's start a conversation.
            </p>

            <a
              href="mailto:trozzytee@gmail.com?subject=Project%20enquiry%20-%20TROZZYTEE"
              className="button-primary mt-9 inline-flex items-center gap-2"
            >
              <Mail size={15} />
              Get in touch
              <ArrowUpRight size={15} />
            </a>

            <p className="mt-5 text-xs text-[#9297a2]">
              Or email me directly at{" "}
              <a
                href="mailto:trozzytee@gmail.com"
                className="text-white underline underline-offset-4 transition hover:text-[#e44747]"
              >
                trozzytee@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
