import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { GitHubIcon } from "@/components/ui/icons";
import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/typography";
import { site } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ink text-paper"
    >
      <div className="folio-container pb-16 pt-24 sm:pt-28 lg:pb-20 lg:pt-36">
        <Reveal>
          <SectionLabel index="05" tone="dark">
            Contact
          </SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="display text-[clamp(3.1rem,7.6vw,7rem)] text-paper"
            >
              <MaskReveal>Let&apos;s build</MaskReveal>
              <MaskReveal delay={0.08}>something</MaskReveal>
              <MaskReveal delay={0.16}>
                that <span className="italic text-accent-bright">works.</span>
              </MaskReveal>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2 lg:pl-4">
            <Reveal delay={0.12}>
              <p className="max-w-sm text-[15px] leading-[1.75] text-paper/60">
                Open to freelance projects, full-time roles, and open-source
                collaboration. Email is the fastest way to reach me.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex h-11 items-center gap-2.5 rounded-[2px] bg-paper px-5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent hover:text-paper focus-visible:outline-accent-bright"
                >
                  Email me
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span className="link-underline">GitHub</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16 border-t border-paper/15 pt-8 sm:mt-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="label text-paper/60">Email</span>
              <a
                href={`mailto:${site.email}`}
                className="email-link font-serif text-[clamp(1.8rem,4vw,3rem)] leading-none tracking-[-0.02em] text-paper transition-colors duration-200 hover:text-accent-bright"
              >
                {site.email}
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 text-sm text-paper/60 transition-colors duration-200 hover:text-paper"
            >
              <GitHubIcon className="h-4 w-4" />
              {site.githubLabel}
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
