import { Reveal } from "@/components/ui/reveal";
import { techGroups } from "@/lib/data";

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-y border-line bg-paper-2 py-20 sm:py-24 lg:py-28"
    >
      <div className="folio-container">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-6">
            <h2
              id="stack-heading"
              className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.95] tracking-[-0.02em] text-ink"
            >
              The toolkit<span className="text-accent">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-md text-[15px] leading-[1.7] text-muted lg:ml-auto">
              Languages and frameworks I use across interfaces, servers, and
              systems — picked to fit the problem, not the other way around.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 sm:mt-12">
          {techGroups.map((group) => (
            <div
              key={group.id}
              className="grid gap-4 border-t border-ink/15 py-7 last:border-b lg:grid-cols-[15rem_1fr] lg:gap-10 lg:py-9"
            >
              <div>
                <h3 className="font-serif text-[1.65rem] italic leading-none tracking-[-0.01em] text-ink">
                  {group.title}
                </h3>
                <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-muted">
                  {group.caption}
                </p>
              </div>

              <ul className="flex flex-wrap items-baseline gap-x-[0.45em] gap-y-1">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-serif text-[clamp(1.55rem,2.8vw,2.7rem)] leading-[1.15] tracking-[-0.015em] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
