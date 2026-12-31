import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small numbered label used to anchor each section. */
export function SectionLabel({
  index,
  children,
  tone = "light",
  className,
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "label flex items-center gap-3",
        tone === "dark" ? "text-paper/50" : "text-muted",
        className,
      )}
    >
      <span className={tone === "dark" ? "text-accent-bright" : "text-accent"}>
        {index}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-7",
          tone === "dark" ? "bg-paper/25" : "bg-ink/25",
        )}
      />
      {children}
    </p>
  );
}
