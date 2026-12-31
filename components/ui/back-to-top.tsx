"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  function handleClick() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex items-center gap-2.5 text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
    >
      Back to top
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:bg-white/[0.06]">
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
