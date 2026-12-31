import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/typography";
import { techGroups } from "@/lib/data";

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-y border-line bg-paper-2 py-24 sm:py-28 lg:py-36"
    >
      <div className="folio-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="03">Stack</SectionLabel>
            </Reveal>
            <h2
              id="stack-heading"
              className="display mt-6 text-[clamp(3.1rem,7.2vw,6.5rem)] text-ink"
            >
              <MaskReveal>Tools chosen</MaskReveal>
              <MaskReveal delay={0.08}>
                for the <span className="italic">job.</span>
              </MaskReveal>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.12}>
              <p className="max-w-sm text-[15px] leading-[1.75] text-muted lg:ml-auto">
                Languages and frameworks I use across interfaces, servers, and
                systems — picked to fit the problem, not the other way around.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          {techGroups.map((group, groupIndex) => (
            <Reveal key={group.id} y={12} duration={0.55} amount={0.15}>
              <div className="grid gap-5 border-t border-ink/15 py-8 last:border-b sm:gap-6 lg:grid-cols-12 lg:gap-10 lg:py-10">
                <div className="lg:col-span-3">
                  <p className="label text-muted">
                    <span className="text-accent">
                      0{groupIndex + 1}
                    </span>{" "}
                    / {group.title}
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                    {group.caption}
                  </p>
                </div>

                <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:col-span-9">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 font-serif text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.15] tracking-[-0.015em] text-ink"
                    >
                      {item}
                      {itemIndex < group.items.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="font-sans text-lg font-light text-muted/50"
                        >
                          /
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
