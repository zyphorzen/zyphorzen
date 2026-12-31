import { ArrowUpRight, Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { Magnetic } from "@/components/ui/magnetic";
import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { Em, SectionLabel } from "@/components/ui/typography";
import { site } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="contact-glow absolute inset-0" />
        <div className="contact-grid absolute inset-0" />
      </div>

      <div className="container-page relative py-28 sm:py-36 lg:py-44">
        <Reveal>
          <SectionLabel index="05">Contact</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="text-[clamp(2.05rem,9vw,3.25rem)] font-medium leading-[1] tracking-[-0.04em] text-zinc-50 sm:text-6xl lg:text-[clamp(3.5rem,5.6vw,5rem)]"
            >
              <span className="block">
                <MaskReveal>Have a Project</MaskReveal>
              </span>
              <span className="block">
                <MaskReveal delay={0.08}>
                  in <Em className="text-zinc-100">Mind?</Em>
                </MaskReveal>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.1}>
              <p className="max-w-md text-pretty text-xl leading-[1.5] tracking-[-0.015em] text-zinc-300 sm:text-2xl">
                Let&apos;s build something meaningful together.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-zinc-400">
                Whether it&apos;s a fullstack web application, a backend challenge,
                or an open-source collaboration — my inbox is open.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a href={`mailto:${site.email}`} className="btn btn-primary group">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Email me
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost group"
                  >
                    <BrandIcon name="github" className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-accent-bright transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Direct contact strip */}
        <Reveal delay={0.15} className="mt-16 sm:mt-20">
          <div className="flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                Email
              </span>
              <a
                href={`mailto:${site.email}`}
                className="email-link text-xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-2xl"
              >
                {site.email}
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              {site.githubLabel}
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-bright"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
