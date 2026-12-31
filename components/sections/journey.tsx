import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { Em, SectionLabel } from "@/components/ui/typography";
import { timeline } from "@/lib/data";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel index="04">Journey</SectionLabel>
              </Reveal>

              <h2
                id="journey-heading"
                className="mt-5 text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-zinc-50 sm:text-5xl"
              >
                <span className="block">
                  <MaskReveal>Experience</MaskReveal>
                </span>
                <span className="block">
                  <MaskReveal delay={0.08}>
                    <span className="text-zinc-500">&amp;</span>{" "}
                    <Em>Education.</Em>
                  </MaskReveal>
                </span>
              </h2>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xs text-[15px] leading-[1.75] text-zinc-400">
                  Where I&apos;ve studied, worked, and built — the short version.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-8 lg:pl-6 xl:pl-14">
            <ol className="relative ml-1.5 border-l border-white/[0.09] pl-8 sm:ml-2 sm:pl-10">
              {timeline.map((item) => (
                <li key={item.id} className="group relative pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-[-2rem] top-[7px] flex h-[11px] w-[11px] -translate-x-1/2 items-center justify-center rounded-full border border-white/20 bg-ink transition-colors duration-300 group-hover:border-accent-soft sm:left-[-2.5rem]"
                  >
                    <span className="h-[3px] w-[3px] rounded-full bg-zinc-500 transition-colors duration-300 group-hover:bg-accent-bright" />
                  </span>

                  <Reveal y={18}>
                    <div className="grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.18em]">
                        <span className="block text-[13px] normal-case tracking-[0.02em] text-zinc-200">
                          {item.marker}
                        </span>
                        <span className="mt-1.5 block text-zinc-600">
                          {item.type}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-medium tracking-[-0.025em] text-zinc-50 sm:text-[1.4rem]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[15px] text-accent-soft">
                          {item.organization}
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-[1.75] text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
