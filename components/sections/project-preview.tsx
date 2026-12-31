import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Restrained typographic cover for a project. It deliberately does not
 * imitate a product screenshot — the content is set in type instead.
 */
export function ProjectPreview({
  project,
  variant,
}: {
  project: Project;
  variant: "ink" | "accent";
}) {
  const isAccent = variant === "accent";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[4/3] overflow-hidden border p-6 text-paper sm:p-9 lg:aspect-auto lg:min-h-[540px]",
        isAccent ? "border-accent bg-accent" : "border-ink bg-ink",
      )}
    >
      <div className="preview-grid pointer-events-none absolute inset-0" />

      <div className="relative flex w-full flex-col justify-between">
        <div className="label flex justify-between gap-6 text-paper/55">
          <span>{project.category}</span>
          <span>{project.index}</span>
        </div>

        <div className="py-16">
          {isAccent ? (
            <p className="font-serif text-xl italic leading-none text-paper/70 sm:text-2xl">
              Client work, outside the classroom.
            </p>
          ) : null}
          <p
            className={cn(
              "mt-3 font-serif leading-[0.88] tracking-[-0.025em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2",
              isAccent
                ? "text-[clamp(3.4rem,6vw,6.25rem)] italic"
                : "text-[clamp(3.9rem,7vw,6.5rem)]",
            )}
          >
            {project.name}
            <span className={isAccent ? "not-italic" : "text-accent-bright"}>
              .
            </span>
          </p>
        </div>

        <div className="border-t border-paper/20 pt-4">
          <p className="text-[10.5px] uppercase leading-[1.6] tracking-[0.14em] text-paper/60">
            {project.stack.length > 0
              ? project.stack.join(" / ")
              : project.note}
          </p>
        </div>
      </div>
    </div>
  );
}
