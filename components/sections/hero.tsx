import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { site } from "@/lib/data";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="pt-16">
      <div className="folio-container">
        {/* Masthead line */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-line py-4 text-[10.5px] uppercase tracking-[0.16em] text-muted">
          <span className="text-ink">Zyphorzen — Portfolio 2026</span>
          <span className="hidden sm:inline">{site.name}</span>
          <span>
            Informatika · UPN &ldquo;Veteran&rdquo; Jawa Timur
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Name */}
          <div className="pb-12 pt-12 sm:pt-16 lg:col-span-8 lg:pb-16 lg:pr-12 lg:pt-20">
            <p
              className="hero-rise label text-muted"
              style={{ animationDelay: "60ms" }}
            >
              Fullstack Developer &amp; Software Engineer
            </p>

            <h1
              id="hero-heading"
              className="display mt-5 text-[clamp(3.85rem,11.6vw,10.5rem)] text-ink"
            >
              <span className="block overflow-hidden pb-[0.07em] -mb-[0.07em]">
                <span
                  className="hero-mask block"
                  style={{ animationDelay: "120ms" }}
                >
                  Muhammad
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.09em] -mb-[0.09em] pl-[5%] sm:pl-[9%]">
                <span
                  className="hero-mask flex flex-wrap items-baseline gap-x-[0.26em]"
                  style={{ animationDelay: "210ms" }}
                >
                  <span>Syamsu</span>
                  <span className="italic">
                    Niam
                    <span className="not-italic text-accent">.</span>
                  </span>
                </span>
              </span>
            </h1>

            <div
              className="hero-rise mt-8"
              style={{ animationDelay: "360ms" }}
            >
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                <p className="text-[15px] font-medium tracking-[-0.01em] text-ink">
                  Zyphorzen
                </p>
              </div>
              <p className="mt-2 pl-14 text-[15px] text-muted">
                Fullstack web, backend systems, and games.
              </p>
            </div>
          </div>

          {/* Statement & actions */}
          <div className="flex flex-col justify-between border-t border-line pb-12 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pb-16 lg:pl-8 lg:pt-20 xl:pl-10">
            <p
              className="hero-rise label flex items-center gap-2.5 text-muted"
              style={{ animationDelay: "300ms" }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {site.availability}
            </p>

            <div
              className="hero-rise py-12 lg:py-10"
              style={{ animationDelay: "400ms" }}
            >
              <p className="font-serif text-[clamp(1.65rem,2.15vw,2.15rem)] leading-[1.22] tracking-[-0.01em] text-ink">
                &ldquo;I build software with <em>curiosity</em>, precision, and
                a focus on solving real problems.&rdquo;
              </p>
            </div>

            <div
              className="hero-rise flex flex-col gap-5"
              style={{ animationDelay: "500ms" }}
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href="#work"
                  className="group inline-flex h-11 items-center gap-2.5 rounded-[2px] bg-ink px-5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-accent focus-visible:outline-accent"
                >
                  View selected work
                  <ArrowDown
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span className="link-underline">GitHub</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                Scroll for selected work, or{" "}
                <a href="#contact" className="link-underline text-ink">
                  get in touch
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Base line */}
        <div className="flex flex-col gap-2 border-t border-line py-5 text-[10.5px] uppercase tracking-[0.15em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="text-ink">Focus</span> — Web platforms · Backend
            systems · Games
          </p>
          <p className="hidden md:block">
            Next.js / React / TypeScript / Go / C++
          </p>
        </div>
      </div>
    </section>
  );
}
