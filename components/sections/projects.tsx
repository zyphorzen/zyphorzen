import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { ProjectMedia } from "@/components/sections/project-media";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Magnetic } from "@/components/ui/magnetic";
import {
  MaskReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/reveal";
import { Em, SectionLabel } from "@/components/ui/typography";
import {
  featuredProjects,
  openSourceProjects,
  site,
  type FeaturedProject,
} from "@/lib/data";
import { cn } from "@/lib/utils";

function FeaturedProjectRow({
  project,
  reversed,
}: {
  project: FeaturedProject;
  reversed: boolean;
}) {
  const primaryLink = project.links[0];

  const media = (
    <ProjectMedia
      src={project.image}
      alt={project.imageAlt}
      sizes="(min-width: 1024px) 58vw, (min-width: 640px) 88vw, 100vw"
    />
  );

  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
        {primaryLink ? (
          <a
            href={primaryLink.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            aria-label={`${project.name} on GitHub — ${primaryLink.label} (opens in a new tab)`}
            className="block rounded-2xl"
          >
            {media}
          </a>
        ) : (
          media
        )}
      </div>

      <div
        className={cn(
          "lg:col-span-5",
          reversed ? "lg:order-1 lg:pr-2 xl:pl-2" : "lg:pl-1",
        )}
      >
        <StaggerGroup
          className="flex flex-col items-start"
          stagger={0.07}
          amount={0.2}
        >
          <StaggerItem>
            <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-zinc-500">
              <span className="text-accent-soft">{project.index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-white/15" />
              {project.kicker}
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mt-4 text-[2rem] font-medium leading-none tracking-[-0.035em] text-zinc-50 sm:text-4xl lg:text-[2.6rem]">
              {project.name}
            </h3>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-zinc-400">
              {project.description}
            </p>
          </StaggerItem>

          {project.stack.length > 0 ? (
            <StaggerItem className="mt-6">
              <ul
                className="flex flex-wrap gap-2"
                aria-label={`${project.name} technologies`}
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[10.5px] text-zinc-400 transition-colors duration-300 group-hover:border-white/[0.12]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ) : null}

          {project.links.length > 0 || project.note ? (
            <StaggerItem className="mt-8">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {project.links.map((link) => (
                  <Magnetic key={link.href} strength={0.16}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-2 border-b border-white/15 pb-1 text-sm font-medium text-zinc-100 transition-colors duration-300 hover:border-accent-soft hover:text-white"
                    >
                      {link.type === "github" ? (
                        <BrandIcon
                          name="github"
                          className="h-4 w-4 text-zinc-400 transition-colors duration-300 group-hover/link:text-zinc-100"
                        />
                      ) : (
                        <Globe
                          aria-hidden="true"
                          className="h-4 w-4 text-zinc-400"
                        />
                      )}
                      {link.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-zinc-500 transition-all duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-accent-bright"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </Magnetic>
                ))}

                {project.note ? (
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-600">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-zinc-600"
                    />
                    {project.note}
                  </p>
                ) : null}
              </div>
            </StaggerItem>
          ) : null}
        </StaggerGroup>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="02">Selected Works</SectionLabel>
            </Reveal>
            <h2
              id="projects-heading"
              className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-zinc-50 sm:text-5xl lg:text-[3.75rem]"
            >
              <span className="block">
                <MaskReveal>Selected</MaskReveal>
              </span>
              <span className="block">
                <MaskReveal delay={0.08}>
                  <Em>Works.</Em>
                </MaskReveal>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <Reveal delay={0.1}>
              <p className="max-w-sm text-[15px] leading-relaxed text-zinc-400 lg:ml-auto">
                A selection of things I&apos;ve been building — from e-commerce
                systems and client work to open-source games.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Featured work */}
        <div className="mt-16 flex flex-col gap-24 sm:mt-20 lg:mt-24 lg:gap-32">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectRow
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>

        {/* Open source */}
        <div className="mt-28 lg:mt-36">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/[0.07] pt-10">
              <div>
                <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
                  <span aria-hidden="true" className="h-px w-6 bg-white/15" />
                  Open Source
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-zinc-50 sm:text-3xl">
                  Games, experiments <Em className="text-zinc-400">&amp;</Em>{" "}
                  open code.
                </h3>
              </div>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
              >
                All repositories on GitHub
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-bright"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <StaggerGroup
            className="mt-8 border-t border-white/[0.07]"
            stagger={0.09}
            amount={0.05}
          >
            {openSourceProjects.map((repo) => (
              <StaggerItem key={repo.id}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="group grid grid-cols-[6.5rem_1fr] items-start gap-4 border-b border-white/[0.07] py-6 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8 sm:px-2"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-surface sm:w-48 lg:w-56">
                    <Image
                      src={repo.image}
                      alt={repo.imageAlt}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 104px"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06]"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h4 className="text-lg font-medium tracking-[-0.02em] text-zinc-100 transition-colors duration-300 group-hover:text-white">
                        {repo.name}
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                        {repo.category}
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-zinc-400 sm:text-sm">
                      {repo.description}
                    </p>
                    <ul
                      className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] text-zinc-500"
                      aria-label={`${repo.name} technologies`}
                    >
                      {repo.stack.map((tech, techIndex) => (
                        <li key={tech} className="flex items-center gap-2.5">
                          {techIndex > 0 ? (
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 rounded-full bg-zinc-700"
                            />
                          ) : null}
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <span className="sr-only">(opens in a new tab)</span>
                  </div>

                  <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:border-accent-soft/50 group-hover:bg-accent/10 group-hover:text-white sm:flex">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
