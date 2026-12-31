import { BrandIcon } from "@/components/ui/brand-icon";
import type { TechIconName } from "@/lib/data";

/** Custom monogram mark for Drogon, which has no Simple Icons glyph. */
function DrogonMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M4.5 3.25h6.7c4.9 0 7.9 3.4 7.9 8.75s-3 8.75-7.9 8.75H4.5V3.25Zm3.2 3.05v11.4h3.1c2.8 0 4.85-2 4.85-5.7s-2.05-5.7-4.85-5.7h-3.1Z" />
      <path d="M15.9 1.6 21 3.35l-2.25 2.8-2.85-4.55Z" />
    </svg>
  );
}

export function TechIcon({
  name,
  className,
}: {
  name: TechIconName;
  className?: string;
}) {
  if (name === "drogon") {
    return <DrogonMark className={className} />;
  }
  return <BrandIcon name={name} className={className} />;
}
