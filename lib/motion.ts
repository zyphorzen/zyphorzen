import type { Transition, Variants } from "motion/react";

/** Signature easing curves shared across every motion component. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_SOFT = [0.33, 1, 0.68, 1] as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 170,
  damping: 22,
  mass: 0.6,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: EASE_SOFT },
  },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const maskUp: Variants = {
  hidden: { y: "115%" },
  visible: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

export const VIEWPORT = { once: true, amount: 0.2 } as const;
