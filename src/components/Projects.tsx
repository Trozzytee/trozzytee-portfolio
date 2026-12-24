
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export function Projects() {
  return (
    <section id="work" className="section-pad">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="eyebrow">Selected work</div>
            <h2 className="display-title mt-5 text-4xl font-semibold sm:text-5xl">
              Ideas, made <span className="accent-text">real.</span>
            </h2>
          </div>

          <p className="max-w-[350px] text-[13px] leading-6 text-[#9297a2]">
            A collection of digital experiences, independent projects and
            experiments built with purpose.
          </p>
        </div>

        {/* PROJECT 02 — EMBER & OAK */}
        <article className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#20232a]">
          <div className="relative overflow-hidden bg-[#25272b]">
            <Image
              src="/projects/ember-and-oak-home.png"
              alt="EMBER & OAK restaurant website homepage"
              width={1883}
              height={824}
              className="h-auto w-full object-cover object-top transition duration-700 hover:scale-[1.015]"
            />

            <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-2 text-[10px] tracking-wider text-white backdrop-blur-md">
              PROJECT / 02
            </span>
          </div>

          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[.12em] text-[#e44747]">
                RESTAURANT WEBSITE / CONCEPT
              </div>

              <h3 className="display-title mt-4 text-3xl font-semibold sm:text-4xl">
                EMBER & OAK.
              </h3>

              <p className="mt-4 max-w-[600px] text-sm leading-7 text-[#a0a5af]">
                A premium restaurant website concept centred around
                contemporary fire-led dining. Combining editorial
                typography, cinematic imagery and an elegant interface
                to create an immersive digital restaurant experience.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://ember-and-oak-orcin-omega.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary inline-flex items-center gap-2"
                >
                  View Live Demo
                  <ExternalLink size={16} />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm text-white transition hover:border-[#e44747] hover:text-[#e44747]"
                >
                  Discuss a similar project
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="text-[10px] tracking-widest text-[#777e89]">
                PROJECT DETAILS
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <div className="text-[#777e89]">Type</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Self-initiated concept
                  </div>
                </div>

                <div>
                  <div className="text-[#777e89]">Focus</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Restaurant branding & digital experience
                  </div>
                </div>

                <div>
                  <div className="text-[#777e89]">Technology</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Next.js, React, TypeScript, Tailwind CSS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* PROJECT 01 — NORTHSTAR */}
        <article className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#20232a]">
          <div className="relative overflow-hidden bg-[#25272b]">
            <Image
              src="/projects/northstar-home.png"
              alt="Northstar Construction website homepage showing its architectural design and navigation"
              width={1883}
              height={824}
              className="h-auto w-full object-cover object-top transition duration-700 hover:scale-[1.015]"
            />

            <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-2 text-[10px] tracking-wider text-white backdrop-blur-md">
              PROJECT / 01
            </span>
          </div>

          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[.12em] text-[#e44747]">
                BUSINESS WEBSITE / CONCEPT
              </div>

              <h3 className="display-title mt-4 text-3xl font-semibold sm:text-4xl">
                Northstar Construction.
              </h3>

              <p className="mt-4 max-w-[600px] text-sm leading-7 text-[#a0a5af]">
                A premium website concept for a construction company,
                designed to communicate craftsmanship, establish trust
                and encourage prospective clients to enquire about projects.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://northstar-construction.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary inline-flex items-center gap-2"
                >
                  View Live Demo
                  <ExternalLink size={16} />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm text-white transition hover:border-[#e44747] hover:text-[#e44747]"
                >
                  Discuss a similar project
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="text-[10px] tracking-widest text-[#777e89]">
                PROJECT DETAILS
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <div className="text-[#777e89]">Type</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Self-initiated concept
                  </div>
                </div>

                <div>
                  <div className="text-[#777e89]">Focus</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Business website & enquiry experience
                  </div>
                </div>

                <div>
                  <div className="text-[#777e89]">Technology</div>
                  <div className="mt-1 text-[#e5e5e5]">
                    Next.js, React, TypeScript, Tailwind CSS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
