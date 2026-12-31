import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { featuredProjects, openSourceProjects, site } from "@/lib/data";

function NexCartSystemMap() {
  return (
    <figure className="bg-ink text-paper">
      <figcaption className="flex items-center justify-between gap-4 border-b border-paper/15 px-5 py-3.5 sm:px-7">
        <span className="label text-paper/55">System map</span>
        <span className="label text-accent-bright">Active development</span>
      </figcaption>

      <div className="px-5 py-6 sm:px-7 sm:py-8">
        <div className="grid grid-cols-2 divide-x divide-paper/15">
          <div className="pr-4 sm:pr-6">
            <p className="label text-paper/40">Client</p>
            <p className="mt-2 text-[15px] font-medium">Storefront</p>
            <p className="mt-0.5 text-[12.5px] text-paper/55">
              React · TypeScript
            </p>
          </div>
          <div className="pl-4 sm:pl-6">
            <p className="label text-paper/40">Client</p>
            <p className="mt-2 text-[15px] font-medium">Admin</p>
            <p className="mt-0.5 text-[12.5px] text-paper/55">
              React · TypeScript
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="flex flex-col items-center py-2">
          <span className="h-3.5 w-px bg-paper/25" />
          <span className="label py-1 text-paper/40">REST · JSON</span>
          <span className="h-3.5 w-px bg-paper/25" />
        </div>

        <div className="flex items-end justify-between gap-4 bg-accent px-4 py-4 sm:px-5">
          <div>
            <p className="label text-paper/70">API</p>
            <p className="mt-1.5 font-serif text-[1.9rem] italic leading-none">
              Drogon
            </p>
          </div>
          <p className="text-right text-[12.5px] leading-relaxed text-paper/85">
            C++23
            <br />
            REST API
          </p>
        </div>

        <div aria-hidden="true" className="grid grid-cols-2">
          <span className="mx-auto h-5 w-px bg-paper/25" />
          <span className="mx-auto h-5 w-px bg-paper/25" />
        </div>

        <div className="grid grid-cols-2 divide-x divide-paper/15">
          <div className="pr-4 sm:pr-6">
            <p className="label text-paper/40">Primary store</p>
            <p className="mt-2 text-[15px] font-medium">MySQL</p>
          </div>
          <div className="pl-4 sm:pl-6">
            <p className="label text-paper/40">Cache</p>
            <p className="mt-2 text-[15px] font-medium">Redis</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function FeaturedProjects() {
  const [nexcart, kinikawaka] = featuredProjects;

  return (
    <>
      <article>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-ink/25 pt-4">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="label text-accent">{nexcart.index}</span>
            <span className="label text-muted">{nexcart.category}</span>
          </p>
          {nexcart.link ? (
            <a
              href={nexcart.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-accent"
            >
              <span className="link-underline">{nexcart.link.label}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>

        <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-[clamp(3.5rem,6.2vw,5.5rem)] leading-[0.9] tracking-[-0.025em] text-ink">
              {nexcart.name}
              <span className="text-accent">.</span>
            </h3>
            <p className="mt-6 max-w-md text-[16px] leading-[1.7] text-muted">
              {nexcart.description}
            </p>
            <div className="mt-7 border-t border-line pt-4">
              <p className="label text-muted">Stack</p>
              <p className="mt-2 max-w-md text-[13.5px] leading-[1.9] text-ink">
                {nexcart.stack.join(" · ")}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <NexCartSystemMap />
          </div>
        </div>
      </article>

      <article className="mt-20 border-t border-ink/25 pt-6 sm:mt-24">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="label text-accent">{kinikawaka.index}</span>
              <span className="label text-muted">{kinikawaka.category}</span>
            </p>
            <h3 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.75rem)] leading-[0.9] tracking-[-0.025em] text-ink">
              {kinikawaka.name}
              <span className="text-accent">.</span>
            </h3>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-lg text-[16px] leading-[1.7] text-muted">
              {kinikawaka.description}
            </p>
            {kinikawaka.note ? (
              <p className="mt-5 flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                <span
                  aria-hidden="true"
                  className="mt-[0.42rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {kinikawaka.note}
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </>
  );
}

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="pb-24 pt-20 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      <div className="folio-container">
        <div className="border-t border-ink/20 pt-5">
          <Reveal>
            <p className="label text-muted">Selected work</p>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2
              id="work-heading"
              className="display text-[clamp(3.15rem,7vw,6.5rem)] text-ink lg:col-span-7"
            >
              <MaskReveal>Built to be</MaskReveal>
              <MaskReveal delay={0.08}>
                <span className="italic">used</span>
                <span className="text-accent">.</span>
              </MaskReveal>
            </h2>
            <Reveal
              delay={0.12}
              className="lg:col-span-4 lg:col-start-9 lg:pb-2"
            >
              <p className="max-w-sm text-[15px] leading-[1.7] text-muted">
                Client work and open-source projects — from an e-commerce
                backend in C++ to small web tools and two games.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <FeaturedProjects />
        </div>

        <div className="mt-20 sm:mt-24 lg:mt-28">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink/25 pb-4">
              <h3 className="font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-none tracking-[-0.02em] text-ink">
                Open source <span className="italic">&amp; experiments</span>
              </h3>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                <span className="link-underline">All repositories</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <ol>
            {openSourceProjects.map((project) => (
              <li key={project.id} className="border-b border-line">
                <a
                  href={project.link?.href ?? site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-3 grid gap-x-6 gap-y-2.5 px-3 py-6 transition-colors duration-300 hover:bg-paper-2/70 focus-visible:bg-paper-2/70 sm:-mx-4 sm:px-4 lg:grid-cols-12 lg:items-baseline lg:gap-y-0 lg:py-7"
                >
                  <span className="label text-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent lg:col-span-1">
                    {project.index}
                  </span>

                  <div className="lg:col-span-4">
                    <h4 className="font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent">
                      {project.name}
                    </h4>
                    <p className="label mt-2.5 text-muted">
                      {project.category}
                    </p>
                  </div>

                  <p className="max-w-xl text-[14px] leading-[1.7] text-muted lg:col-span-5">
                    {project.description}
                  </p>

                  <div className="flex items-baseline justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:gap-2">
                    <span className="text-[12px] leading-relaxed text-muted lg:text-right">
                      {project.stack.join(" · ")}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-focus-visible:text-accent"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
