import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { GitHubIcon } from "@/components/ui/icons";
import { MaskReveal, Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ink text-paper"
    >
      <div className="folio-container pb-14 pt-20 sm:pt-24 lg:pb-16 lg:pt-28">
        <Reveal>
          <p className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-paper/65">
            <span
              aria-hidden="true"
              className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright"
            />
            Open to freelance projects, full-time roles, and open-source
            collaboration.
          </p>
        </Reveal>

        <h2
          id="contact-heading"
          className="display mt-7 text-[clamp(2rem,10.2vw,9.25rem)] leading-[0.95] text-paper"
        >
          <MaskReveal>
            <a
              href={`mailto:${site.email}`}
              className="email-link whitespace-nowrap transition-colors duration-200 hover:text-accent-bright"
            >
              zyphorzen<span className="text-accent-bright">@</span>gmail.com
            </a>
          </MaskReveal>
        </h2>

        <div className="mt-10 grid gap-8 border-t border-paper/15 pt-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-6">
            <p className="max-w-md font-serif text-[clamp(1.35rem,2vw,1.75rem)] leading-[1.35] tracking-[-0.01em] text-paper/85">
              Tell me what you&apos;re building.
            </p>
          </Reveal>

          <Reveal
            delay={0.06}
            className="flex flex-wrap items-center gap-x-5 gap-y-4 lg:col-span-6 lg:justify-end"
          >
            <CopyEmailButton email={site.email} />
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2 text-sm text-paper/70 transition-colors duration-200 hover:text-paper"
            >
              <GitHubIcon className="h-4 w-4" />
              <span className="link-underline">{site.githubLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
