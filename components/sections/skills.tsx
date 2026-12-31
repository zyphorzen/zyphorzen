import { MaskReveal, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { Em, SectionLabel } from "@/components/ui/typography";
import { techGroups } from "@/lib/data";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel index="03">Tech Stack</SectionLabel>
              </Reveal>

              <h2
                id="skills-heading"
                className="mt-5 text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-zinc-50 sm:text-5xl"
              >
                <span className="block">
                  <MaskReveal>Tools I</MaskReveal>
                </span>
                <span className="block">
                  <MaskReveal delay={0.08}>
                    <Em>Work</Em> With.
                  </MaskReveal>
                </span>
              </h2>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xs text-[15px] leading-[1.75] text-zinc-400">
                  A focused toolkit for building fullstack products — from the
                  first interface to the systems behind it.
                </p>
              </Reveal>

              <Reveal delay={0.18} className="mt-8 hidden lg:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                  {"// the right tool for the problem"}
                </p>
              </Reveal>
            </div>
          </div>

          {/* Stack matrix */}
          <div className="lg:col-span-8">
            <div className="border-t border-white/[0.07]">
              {techGroups.map((group, index) => (
                <div
                  key={group.id}
                  className="grid gap-5 border-b border-white/[0.07] py-8 sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:py-10"
                >
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                      <span className="text-accent-soft/80">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="h-px w-4 bg-white/10" />
                    </p>
                    <h3 className="mt-2.5 text-[15px] font-medium tracking-[-0.01em] text-zinc-100">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 hidden max-w-[9rem] text-xs leading-relaxed text-zinc-500 sm:block">
                      {group.caption}
                    </p>
                  </div>

                  <StaggerGroup
                    as="ul"
                    className="flex flex-wrap content-start gap-2.5"
                    stagger={0.05}
                    amount={0.15}
                  >
                    {group.items.map((item) => (
                      <StaggerItem as="li" key={item.name}>
                        <div className="group flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]">
                          <TechIcon
                            name={item.icon}
                            className="h-[17px] w-[17px] text-zinc-400 transition-all duration-300 group-hover:scale-110 group-hover:text-accent-bright"
                          />
                          <span className="text-[13px] font-medium tracking-[-0.01em] text-zinc-300 transition-colors duration-300 group-hover:text-zinc-50">
                            {item.name}
                          </span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
