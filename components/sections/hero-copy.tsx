"use client";

import { m, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Magnetic } from "@/components/ui/magnetic";
import { site } from "@/lib/data";
import { EASE_OUT } from "@/lib/motion";

/** Hero animations start just as the intro curtain begins to lift. */
const BASE_DELAY = 0.55;

export function HeroCopy() {
  const reduceMotion = useReducedMotion();
  const base = reduceMotion ? 0 : BASE_DELAY;

  return (
    <div className="relative z-10 lg:col-span-7">
      <m.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: base }}
        className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 backdrop-blur-md sm:text-[10.5px]"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400/70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Available for Opportunities
      </m.p>

      <m.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: base + 0.08 }}
        className="mt-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400 sm:mt-8"
      >
        <span aria-hidden="true" className="h-px w-8 bg-accent-soft/70" />
        Hello, I&apos;m
      </m.p>

      <h1
        id="hero-heading"
        aria-label={site.name}
        className="mt-4 text-[clamp(2.65rem,7.4vw,6.35rem)] font-medium leading-[0.94] tracking-[-0.045em] text-zinc-50"
      >
        <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
          <m.span
            aria-hidden="true"
            className="block will-change-transform"
            initial={{ y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: EASE_OUT, delay: base + 0.12 }}
          >
            Muhammad
          </m.span>
        </span>
        <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <m.span
            aria-hidden="true"
            className="flex flex-wrap items-baseline gap-x-[0.2em] will-change-transform"
            initial={{ y: "112%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: EASE_OUT, delay: base + 0.22 }}
          >
            <span>Syamsu</span>
            <span className="font-serif font-normal italic tracking-[-0.02em] text-zinc-100">
              Niam<span className="text-accent-soft">.</span>
            </span>
          </m.span>
        </span>
      </h1>

      <m.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: base + 0.38 }}
        className="mt-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-200 sm:text-lg"
      >
        Fullstack Developer{" "}
        <span className="font-serif text-[1.12em] font-normal italic text-zinc-400">
          &amp;
        </span>{" "}
        Software Engineer
      </m.p>

      <m.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: base + 0.46 }}
        className="mt-5 max-w-[34rem] text-pretty text-[15px] leading-[1.75] text-zinc-400 sm:text-base"
      >
        {site.tagline}
      </m.p>

      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: base + 0.54 }}
        className="mt-9 flex flex-wrap items-center gap-3"
      >
        <Magnetic>
          <a href="#projects" className="btn btn-primary group">
            Explore My Work
            <ArrowDown
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </Magnetic>
        <Magnetic>
          <a href="#contact" className="btn btn-ghost group">
            Let&apos;s Talk
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 text-accent-bright transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Magnetic>
      </m.div>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: base + 0.66 }}
        className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-400"
      >
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-zinc-100"
        >
          <BrandIcon
            name="github"
            className="h-4 w-4 text-zinc-500 transition-colors duration-300 group-hover:text-zinc-200"
          />
          <span className="link-underline">GitHub</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <span aria-hidden="true" className="hidden h-4 w-px bg-white/10 sm:block" />
        <a
          href={`mailto:${site.email}`}
          className="link-underline text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
        >
          {site.email}
        </a>
      </m.div>
    </div>
  );
}
