"use client";

import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { BrandIcon, type BrandIconName } from "@/components/ui/brand-icon";
import { cn } from "@/lib/utils";

type CodeLine = { line: number; content: ReactNode };

const kw = "text-[#C4B5FD]";
const str = "text-[#A9E3C4]";
const key = "text-zinc-200";
const punc = "text-zinc-600";
const bool = "text-[#F0ABFC]";

const codeLines: CodeLine[] = [
  {
    line: 1,
    content: (
      <>
        <span className={kw}>const</span> <span className="text-zinc-100">developer</span>{" "}
        <span className={punc}>= {"{"}</span>
      </>
    ),
  },
  {
    line: 2,
    content: (
      <>
        {"  "}
        <span className={key}>name</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;Muhammad Syamsu Niam&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 3,
    content: (
      <>
        {"  "}
        <span className={key}>alias</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;Zyphorzen&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 4,
    content: (
      <>
        {"  "}
        <span className={key}>role</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;Fullstack Developer&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 5,
    content: (
      <>
        {"  "}
        <span className={key}>stack</span>
        <span className={punc}>: [</span>
        <span className={str}>&quot;TypeScript&quot;</span>
        <span className={punc}>, </span>
        <span className={str}>&quot;Go&quot;</span>
        <span className={punc}>, </span>
        <span className={str}>&quot;C++&quot;</span>
        <span className={punc}>],</span>
      </>
    ),
  },
  {
    line: 6,
    content: (
      <>
        {"  "}
        <span className={key}>web</span>
        <span className={punc}>: [</span>
        <span className={str}>&quot;Next.js&quot;</span>
        <span className={punc}>, </span>
        <span className={str}>&quot;React&quot;</span>
        <span className={punc}>],</span>
      </>
    ),
  },
  {
    line: 7,
    content: (
      <>
        {"  "}
        <span className={key}>backend</span>
        <span className={punc}>: [</span>
        <span className={str}>&quot;Laravel&quot;</span>
        <span className={punc}>, </span>
        <span className={str}>&quot;Drogon&quot;</span>
        <span className={punc}>],</span>
      </>
    ),
  },
  {
    line: 8,
    content: (
      <>
        {"  "}
        <span className={key}>education</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;Informatika&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 9,
    content: (
      <>
        {"  "}
        <span className={key}>campus</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;UPN Veteran Jatim&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 10,
    content: (
      <>
        {"  "}
        <span className={key}>focus</span>
        <span className={punc}>: </span>
        <span className={str}>&quot;clean code, real problems&quot;</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 11,
    content: (
      <>
        {"  "}
        <span className={key}>openToWork</span>
        <span className={punc}>: </span>
        <span className={bool}>true</span>
        <span className={punc}>,</span>
      </>
    ),
  },
  {
    line: 12,
    content: (
      <>
        <span className={punc}>{"}"}</span> <span className={kw}>satisfies</span>{" "}
        <span className="text-zinc-100">Developer</span>
        <span className={punc}>;</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.16em] animate-blink bg-accent-soft/80"
        />
      </>
    ),
  },
];

type Chip = {
  label: string;
  icon: BrandIconName;
  className: string;
  depth: number;
  duration: string;
  delay: string;
};

const chips: Chip[] = [
  {
    label: "Next.js",
    icon: "nextjs",
    className: "right-0 top-0 sm:-right-3 sm:top-5",
    depth: 1.7,
    duration: "7.5s",
    delay: "0.2s",
  },
  {
    label: "TypeScript",
    icon: "typescript",
    className: "left-0 top-[31%] sm:-left-5 lg:-left-8",
    depth: 1.2,
    duration: "8.5s",
    delay: "1.1s",
  },
  {
    label: "Go",
    icon: "go",
    className: "bottom-[17%] left-0 sm:-left-4 lg:-left-7",
    depth: 1.9,
    duration: "7s",
    delay: "1.7s",
  },
  {
    label: "C++",
    icon: "cpp",
    className: "bottom-0 right-2 sm:-right-2 sm:bottom-9",
    depth: 1.4,
    duration: "9s",
    delay: "0.6s",
  },
];

function FloatingChip({
  chip,
  x,
  y,
}: {
  chip: Chip;
  x: MotionValue<number>;
  y: MotionValue<number>;
}) {
  const tx = useTransform(x, (value) => value * chip.depth * 22);
  const ty = useTransform(y, (value) => value * chip.depth * 22);

  return (
    <m.div
      style={{ x: tx, y: ty }}
      className={cn("absolute z-20", chip.className)}
    >
      <div
        className="animate-float flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#111113]/85 px-2.5 py-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-md sm:gap-2.5 sm:px-3 sm:py-2.5"
        style={{ animationDuration: chip.duration, animationDelay: chip.delay }}
      >
        <BrandIcon
          name={chip.icon}
          className="h-3.5 w-3.5 text-zinc-300 sm:h-4 sm:w-4"
        />
        <span className="text-[10.5px] font-medium tracking-[-0.01em] text-zinc-200 sm:text-xs">
          {chip.label}
        </span>
      </div>
    </m.div>
  );
}

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, { stiffness: 110, damping: 18, mass: 0.6 });
  const sy = useSpring(ny, { stiffness: 110, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5.5, 5.5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    nx.set((event.clientX - rect.left) / rect.width - 0.5);
    ny.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    nx.set(0);
    ny.set(0);
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 mx-auto w-full max-w-[500px] lg:col-span-5 lg:max-w-[540px]"
      style={{ perspective: 1500 }}
    >
      {/* Orbital rings + ambient glow */}
      <div className="pointer-events-none absolute -inset-12 -z-10 flex items-center justify-center sm:-inset-16">
        <div className="absolute h-[86%] w-[86%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18),transparent_64%)] blur-2xl" />
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="animate-spin-slow h-full w-full max-w-[640px] opacity-80"
        >
          <circle cx="300" cy="300" r="252" stroke="rgba(255,255,255,0.055)" />
          <circle
            cx="300"
            cy="300"
            r="204"
            stroke="rgba(255,255,255,0.065)"
            strokeDasharray="2 9"
          />
          <circle
            cx="300"
            cy="300"
            r="288"
            stroke="rgba(255,255,255,0.04)"
            strokeDasharray="1 13"
          />
          <circle cx="300" cy="48" r="3" fill="#A78BFA" />
          <circle cx="86" cy="432" r="2" fill="rgba(255,255,255,0.35)" />
          <path
            d="M300 12v18M300 570v18M12 300h18M570 300h18"
            stroke="rgba(255,255,255,0.18)"
          />
        </svg>
      </div>

      <div className="relative px-3 py-8 sm:px-6 sm:py-10">
        <m.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
            delay: reduceMotion ? 0 : 0.72,
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0d10]/85 shadow-[0_50px_100px_-35px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-400">
                  <BrandIcon
                    name="typescript"
                    className="h-3 w-3 text-[#6EA8F7]"
                  />
                  identity.ts
                </span>
              </div>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-600">
                TS
              </span>
            </div>

            {/* Code */}
            <div className="overflow-hidden px-3 py-4 sm:px-5 sm:py-5">
              <code className="block font-mono text-[10px] leading-[1.95] sm:text-[12px] lg:text-[12.5px]">
                {codeLines.map(({ line, content }) => (
                  <span key={line} className="flex whitespace-pre">
                    <span className="w-6 shrink-0 select-none text-right text-zinc-700 sm:w-7">
                      {String(line).padStart(2, "0")}
                    </span>
                    <span className="pl-3 sm:pl-4">{content}</span>
                  </span>
                ))}
              </code>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[9.5px] text-zinc-600 sm:px-5 sm:text-[10px]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                main
              </span>
              <span>UTF-8 · TypeScript</span>
            </div>
          </div>
        </m.div>

        {/* Floating stack chips */}
        {chips.map((chip) => (
          <FloatingChip key={chip.label} chip={chip} x={sx} y={sy} />
        ))}
      </div>
    </div>
  );
}
