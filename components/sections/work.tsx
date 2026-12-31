import { ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/sections/project-preview";
import { GitHubIcon } from "@/components/ui/icons";
import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/typography";
import {
  featuredProjects,
  openSourceProjects,
  site,
  type Project,
} from "@/lib/data";

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="lg:pb-3">
      <div className="flex items-center justify-between gap-6 border-t border-ink/20 pt-4">
        <span className="label text-accent">{project.index}</span>
        <span className="label text-muted">{project.category}</span>
      </div>

      <h3 className="mt-5 font-serif text-[clamp(3.25rem,5.6vw,5.25rem)] leading-[0.9] tracking-[-0.025em] text-ink">
        {project.name}
        <span className="text-accent">.</span>
      </h3>

      <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-muted">
        {project.description}
      </p>

      {project.stack.length > 0 ? (
        <div className="mt-6 border-t border-line pt-4">
          <p className="label text-muted">Stack</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-ink">
            {project.stack.map((tech, index) => (
              <li key={tech} className="flex items-center gap-4">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-muted/50">
                    /
                  </span>
                ) : null}
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.link ? (
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          {project.link.label}
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : null}

      {project.note ? (
        <p className="mt-8 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
          />
          {project.note}
        </p>
      ) : null}
    </div>
  );
}

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-24 sm:py-28 lg:py-36"
    >
      <div className="folio-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02">Selected work</SectionLabel>
            </Reveal>
            <h2
              id="work-heading"
              className="display mt-6 text-[clamp(3.1rem,7.2vw,6.5rem)] text-ink"
            >
              <MaskReveal>Built to be</MaskReveal>
              <MaskReveal delay={0.08}>
                <span className="italic">used.</span>
              </MaskReveal>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.12}>
              <p className="max-w-sm text-[15px] leading-[1.75] text-muted lg:ml-auto">
                A cross-section of client work, open-source products, and
                experiments — shown as typographic previews rather than
                mocked-up screenshots.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Featured work */}
        <div className="mt-16 flex flex-col gap-24 sm:mt-20 lg:gap-32">
          {featuredProjects.map((project, index) => {
            const reversed = index % 2 === 1;
            const preview = (
              <ProjectPreview
                project={project}
                variant={reversed ? "accent" : "ink"}
              />
            );

            return (
              <article
                key={project.id}
                className="group grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10"
              >
                <div
                  className={
                    reversed
                      ? "lg:order-2 lg:col-span-4 lg:col-start-9"
                      : "lg:col-span-5"
                  }
                >
                  <ProjectDetails project={project} />
                </div>

                <div
                  className={
                    reversed
                      ? "lg:order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1"
                      : "lg:col-span-7"
                  }
                >
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} — ${project.link.label} (opens in a new tab)`}
                      className="block"
                    >
                      {preview}
                    </a>
                  ) : (
                    preview
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Open source index */}
        <div className="mt-28 lg:mt-36">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/25 pb-5">
              <h3 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-none tracking-[-0.02em] text-ink">
                Open source &amp; experiments
              </h3>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                All repositories
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <div>
            {openSourceProjects.map((project) => (
              <Reveal key={project.id} y={12} duration={0.55} amount={0.1}>
                <a
                  href={project.link?.href ?? site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-6 gap-y-3 border-b border-line px-3 py-7 transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper sm:px-4 lg:grid-cols-12 lg:items-baseline"
                >
                  <span className="label text-muted transition-colors duration-300 group-hover:text-paper/50 group-focus-visible:text-paper/50 lg:col-span-1">
                    {project.index}
                  </span>

                  <div className="lg:col-span-4">
                    <h4 className="font-serif text-[2rem] leading-none tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 sm:text-[2.4rem]">
                      {project.name}
                    </h4>
                    <p className="label mt-2.5 text-muted transition-colors duration-300 group-hover:text-paper/55 group-focus-visible:text-paper/55">
                      {project.category}
                    </p>
                  </div>

                  <p className="text-[14.5px] leading-[1.65] text-muted transition-colors duration-300 group-hover:text-paper/75 group-focus-visible:text-paper/75 lg:col-span-5">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:gap-2">
                    <span className="label text-muted transition-colors duration-300 group-hover:text-paper/55 group-focus-visible:text-paper/55 lg:text-right">
                      {project.stack.join(" / ")}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-bright group-focus-visible:text-accent-bright"
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
