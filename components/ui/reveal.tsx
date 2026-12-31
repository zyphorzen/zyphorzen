"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Fade + rise once an element enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.7,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked line reveal for display headings. The outer span clips the inner
 * line as it rises into place.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  duration = 0.85,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className={cn(
        "block overflow-hidden pb-[0.09em] -mb-[0.09em]",
        className,
      )}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: "112%" },
          visible: {
            y: "0%",
            transition: { duration, ease: EASE_OUT, delay },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
