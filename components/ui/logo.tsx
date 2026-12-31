import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.04] text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[15px] w-[15px] overflow-visible"
      >
        <path
          d="M5.5 6h12.5L6.5 18H19"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.4" cy="6" r="1.55" fill="#A78BFA" />
      </svg>
    </span>
  );
}

export function Logo({
  href = "#home",
  className,
  label = "Zyphorzen — back to top",
}: {
  href?: string;
  className?: string;
  label?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl text-zinc-50",
        className,
      )}
    >
      <LogoMark className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5" />
      <span className="text-[15px] font-medium tracking-[-0.02em]">
        Zyphorzen
      </span>
    </Link>
  );
}
