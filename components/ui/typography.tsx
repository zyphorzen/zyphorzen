import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Serif italic accent used once per heading for editorial contrast. */
export function Em({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <em
      className={cn(
        "font-serif font-normal italic tracking-[-0.015em]",
        className,
      )}
    >
      {children}
    </em>
  );
}

/** Small mono section marker: `01 — About`. */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500",
        className,
      )}
    >
      <span className="text-accent-soft">{index}</span>
      <span aria-hidden="true" className="h-px w-7 bg-white/15" />
      <span>{children}</span>
    </p>
  );
}
