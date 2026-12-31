import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/typography";
import { aboutFacts, pathItems } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-28 lg:py-36"
    >
      <div className="folio-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="04">About</SectionLabel>
            </Reveal>
            <h2
              id="about-heading"
              className="display mt-6 text-[clamp(3.1rem,7.2vw,6.5rem)] text-ink"
            >
              <MaskReveal>Curious by</MaskReveal>
              <MaskReveal delay={0.08}>
                <span className="italic">default.</span>
              </MaskReveal>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.12}>
              <p className="max-w-sm font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.3] tracking-[-0.01em] text-ink lg:ml-auto">
                I&apos;m Muhammad Syamsu Niam — a fullstack developer and
                software engineering student.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-12 border-t border-line pt-10 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Facts */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label text-muted">At a glance</p>
              <dl className="mt-4">
                {aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3.5 text-sm"
                  >
                    <dt className="text-muted">{fact.label}</dt>
                    <dd className="text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Narrative + path */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="max-w-2xl space-y-5 text-[16.5px] leading-[1.75] text-muted">
                <p>
                  I work across the stack. On the frontend I care about clear
                  hierarchy, usable interfaces, and the details that make a
                  product feel finished. On the backend I enjoy designing APIs,
                  data models, and services that stay reliable as a project
                  grows.
                </p>
                <p>
                  Outside the browser, I build games and tools in C++ to
                  understand how software behaves closer to the metal. I learn
                  best by building real things, then refining them until they
                  are simple enough to maintain.
                </p>
              </div>
            </Reveal>

            <div className="mt-14">
              <Reveal>
                <p className="label text-muted">Path</p>
              </Reveal>
              <ul className="mt-4">
                {pathItems.map((item, index) => (
                  <Reveal
                    key={item.id}
                    y={12}
                    duration={0.55}
                    delay={index * 0.05}
                    amount={0.15}
                  >
                    <li className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                      <span className="label pt-1.5 text-muted">
                        {item.label}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="text-[17px] font-medium tracking-[-0.01em] text-ink">
                            {item.title}
                          </h3>
                          <span className="font-serif text-lg italic text-muted">
                            {item.organization}
                          </span>
                        </div>
                        <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
