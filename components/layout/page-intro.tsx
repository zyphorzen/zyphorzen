import { LogoMark } from "@/components/ui/logo";

/**
 * Short, CSS-only entrance curtain. It animates away on its own, so it works
 * even before hydration and automatically hides for reduced-motion users.
 */
export function PageIntro() {
  return (
    <div
      aria-hidden="true"
      className="page-intro fixed inset-0 z-[90] flex items-center justify-center bg-ink"
    >
      <div className="flex flex-col items-center gap-5">
        <LogoMark className="h-10 w-10 rounded-xl" />
        <div className="h-px w-36 overflow-hidden bg-white/10">
          <span className="page-intro-line block h-full w-full bg-accent-soft" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-zinc-500">
          Zyphorzen
        </span>
      </div>
    </div>
  );
}
