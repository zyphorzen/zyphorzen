import { MaskReveal, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { Em, SectionLabel } from "@/components/ui/typography";
import { aboutMeta, focusAreas } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel index="01">About</SectionLabel>
              </Reveal>

              <h2
                id="about-heading"
                className="mt-5 text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-zinc-50 sm:text-5xl"
              >
                <span className="block">
                  <MaskReveal>A Little</MaskReveal>
                </span>
                <span className="block">
                  <MaskReveal delay={0.08}>
                    <Em>About</Em> Me.
                  </MaskReveal>
                </span>
              </h2>

              <Reveal delay={0.12} className="mt-10 hidden lg:block">
                <dl className="border-t border-white/[0.07]">
                  {aboutMeta.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] py-3 text-[13px]"
                    >
                      <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                        {item.label}
                      </dt>
                      <dd className="flex items-center gap-2 text-right text-zinc-300">
                        {"accent" in item && item.accent ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                          />
                        ) : null}
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-8 lg:pl-6 xl:pl-14">
            <Reveal>
              <p className="text-pretty text-2xl font-normal leading-[1.45] tracking-[-0.02em] text-zinc-100 sm:text-[1.75rem] lg:text-[1.95rem]">
                I&apos;m a fullstack developer who enjoys building web applications,
                exploring backend technologies, and turning ideas into{" "}
                <Em className="text-white">software that works.</Em>
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 grid gap-5 text-[15px] leading-[1.8] text-zinc-400 sm:grid-cols-2 sm:gap-8">
                <p>
                  My work sits where thoughtful interfaces meet reliable systems —
                  crafting responsive frontends with Next.js and React, and building
                  APIs and services with Go, C++, Laravel, and Drogon.
                </p>
                <p>
                  I care about clean architecture, readable code, and the small
                  details that make a product feel considered. Alongside my studies
                  in Informatika at UPN &quot;Veteran&quot; Jawa Timur, I build
                  open-source projects and take on freelance work.
                </p>
              </div>
            </Reveal>

            {/* Focus areas */}
            <div className="mt-14">
              <Reveal>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                  What I focus on
                </p>
              </Reveal>

              <StaggerGroup as="ul" className="mt-3 border-t border-white/[0.07]" stagger={0.07} amount={0.08}>
                {focusAreas.map((area, index) => (
                  <StaggerItem
                    as="li"
                    key={area.title}
                    className="group grid grid-cols-[2.2rem_1fr] gap-x-3 gap-y-1.5 border-b border-white/[0.07] py-5 sm:grid-cols-[2.8rem_11.5rem_1fr] sm:gap-x-4"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-0.5 font-mono text-[11px] text-zinc-600 transition-colors duration-300 group-hover:text-accent-soft"
                    >
                      0{index + 1}
                    </span>
                    <h3 className="text-[15px] font-medium tracking-[-0.01em] text-zinc-100">
                      {area.title}
                    </h3>
                    <p className="col-start-2 text-sm leading-relaxed text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400 sm:col-start-3">
                      {area.description}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
