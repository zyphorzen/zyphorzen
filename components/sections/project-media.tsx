"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered cover reveal: a clip-path curtain lifts while the artwork
 * settles from a slight zoom. Hover scaling is handled by the parent `.group`.
 */
export function ProjectMedia({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.figure
      initial={reduceMotion ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.3, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.95, ease: EASE_OUT }}
      className={cn(
        "beam-border relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface",
        className,
      )}
    >
      <m.div
        initial={reduceMotion ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, ease: EASE_OUT }}
        className="h-full w-full"
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1000}
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="h-full w-full object-cover"
          />
        </div>
      </m.div>

      {/* Soft vignette keeps the artwork grounded on the dark page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]"
      />
    </m.figure>
  );
}
