"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Fade + rise once the element scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.8,
  once = true,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration, ease: EASE_OUT, delay }}
    >
      {children}
    </m.div>
  );
}

/** Parent that staggers its `StaggerItem` children on scroll into view. */
export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  once = true,
  amount = 0.15,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "ul" | "ol";
}) {
  const Component = as === "ul" ? m.ul : as === "ol" ? m.ol : m.div;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      variants={staggerContainer(stagger, delay)}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: "div" | "li" | "article";
}) {
  const Component = as === "li" ? m.li : as === "article" ? m.article : m.div;

  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  );
}

/**
 * Masked line reveal — text slides up from behind an overflow-hidden edge.
 * Use inside headings for the signature editorial entrance.
 */
export function MaskReveal({
  children,
  className,
  innerClassName,
  delay = 0,
  duration = 0.9,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom",
        className,
      )}
    >
      <m.span
        className={cn("inline-block will-change-transform", innerClassName)}
        initial={{ y: "118%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once, amount: 0.5 }}
        transition={{ duration, ease: EASE_OUT, delay }}
      >
        {children}
      </m.span>
    </span>
  );
}
