import { Reveal } from "@/components/ui/reveal";
import { pathItems } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-32"
    >
      <div className="folio-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id="about-heading"
                className="font-serif text-[clamp(2.25rem,4vw,3.85rem)] leading-[1.06] tracking-[-0.02em] text-ink"
              >
                I work across the stack — from the interface down to the{" "}
                <span className="italic">data model</span>.
              </h2>
            </Reveal>

            <div className="mt-8 max-w-xl space-y-5 text-[16px] leading-[1.75] text-muted">
              <p>
                On the frontend I care about clear hierarchy, usable
                interfaces, and the details that make a product feel finished.
                On the backend I enjoy designing APIs, data models, and
                services that stay reliable as a project grows.
              </p>
              <p>
                Outside the browser, I build games and tools in C++ to
                understand how software behaves closer to the metal. I learn
                best by building real things, then refining them until they
                are simple enough to maintain.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label text-muted">Path</p>
            <ol className="mt-4 border-t border-ink/20">
              {pathItems.map((item) => (
                <li key={item.id} className="border-b border-line py-5">
                  <p className="label text-muted">{item.label}</p>
                  <h3 className="mt-2.5 text-[16px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-serif text-[17px] italic leading-snug text-muted">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
