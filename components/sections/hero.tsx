import { ArrowDown } from "lucide-react";
import { HeroCopy } from "@/components/sections/hero-copy";
import { HeroVisual } from "@/components/sections/hero-visual";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32 lg:min-h-screen"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-glow absolute inset-0" />
        <div className="hero-grid absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* Sparse floating marks tied to the background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden select-none lg:block"
      >
        <span className="animate-float-slow absolute left-[4.5%] top-[27%] font-mono text-lg text-white/10">
          +
        </span>
        <span className="animate-float absolute right-[4%] top-[74%] font-mono text-sm text-white/10 [animation-delay:1.4s]">
          +
        </span>
        <span className="absolute left-[46%] top-[17%] h-1 w-1 rounded-full bg-accent-soft/50" />
        <span className="absolute bottom-[19%] right-[36%] h-px w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="container-page flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-10 py-10 sm:gap-12 lg:grid-cols-12 lg:gap-8 lg:py-6">
          <HeroCopy />
          <HeroVisual />
        </div>

        {/* Base line */}
        <div className="animate-fade-up flex flex-col gap-4 border-t border-white/[0.07] py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 [animation-delay:1.15s] sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#about"
            className="group inline-flex w-fit items-center gap-3 transition-colors duration-300 hover:text-zinc-300"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-5 items-start justify-center rounded-full border border-white/15 p-1.5 transition-colors duration-300 group-hover:border-accent-soft/60"
            >
              <ArrowDown className="scroll-hint h-2.5 w-2.5 text-accent-soft" />
            </span>
            Scroll to explore
          </a>
          <p className="tracking-[0.14em] text-zinc-600">
            Informatika — UPN &quot;Veteran&quot; Jawa Timur
          </p>
        </div>
      </div>
    </section>
  );
}
