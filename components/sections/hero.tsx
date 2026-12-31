import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { site } from "@/lib/data";

const currentWork = [
  {
    name: "NexCart",
    detail: "Omnichannel e-commerce — C++23 · Drogon · React",
  },
  {
    name: "The Hollow Japan",
    detail: "Open-world RPG — C++23 · SDL3",
  },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="pt-16">
      <div className="folio-container">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 pt-8 sm:pt-10">
          <p
            className="hero-rise label text-muted"
            style={{ animationDelay: "40ms" }}
          >
            Fullstack Developer &amp; Software Engineer
          </p>
          <p
            className="hero-rise label flex items-center gap-2 text-muted"
            style={{ animationDelay: "40ms" }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            {site.availability}
          </p>
        </div>

        <h1
          id="hero-heading"
          className="display mt-6 text-[clamp(3.55rem,11.2vw,10.5rem)] text-ink sm:mt-8"
        >
          <span className="block overflow-hidden pb-[0.07em] -mb-[0.07em]">
            <span
              className="hero-mask block"
              style={{ animationDelay: "100ms" }}
            >
              Muhammad
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.09em] -mb-[0.09em] sm:pl-[6%]">
            <span
              className="hero-mask block"
              style={{ animationDelay: "190ms" }}
            >
              Syamsu <span className="italic">Niam</span>
              <span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 border-t border-line pt-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          <div
            className="hero-rise lg:col-span-7"
            style={{ animationDelay: "420ms" }}
          >
            <p className="max-w-[33rem] font-serif text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.18] tracking-[-0.01em] text-ink">
              I build software with <em>curiosity</em>, precision, and a focus
              on solving real problems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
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
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink"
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
          </div>

          <div
            className="hero-rise lg:col-span-4 lg:col-start-9"
            style={{ animationDelay: "520ms" }}
          >
            <p className="label text-muted">Currently building</p>
            <ul className="mt-3.5">
              {currentWork.map((item) => (
                <li
                  key={item.name}
                  className="border-t border-line py-3 first:border-t-0 first:pt-0"
                >
                  <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
