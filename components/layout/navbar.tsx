"use client";

import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Logo } from "@/components/ui/logo";
import { navItems, site } from "@/lib/data";
import { EASE_OUT, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SECTION_TO_NAV: Record<string, string> = Object.fromEntries(
  navItems.flatMap((item) => item.sectionIds.map((id) => [id, item.id])),
);

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navItems
      .flatMap((item) => item.sectionIds)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(SECTION_TO_NAV[entry.target.id] ?? "home");
          }
        }
      },
      { rootMargin: "-44% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

export function Navbar() {
  const active = useActiveSection();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(
    null,
  );

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const list = listRef.current;
      const link = linkRefs.current[active];
      if (!list || !link) return;
      setIndicator({ x: link.offsetLeft, width: link.offsetWidth });
    };

    update();

    const list = listRef.current;
    const observer = new ResizeObserver(update);
    if (list) observer.observe(list);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [active]);

  /* Mobile menu: scroll lock, initial focus, focus trap, Escape to close. */
  useEffect(() => {
    if (!open) return;

    const body = document.body;
    body.classList.add("no-scroll");

    const raf = window.requestAnimationFrame(() => {
      const first = menuRef.current?.querySelector<HTMLElement>("a[href]");
      first?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable: HTMLElement[] = [];
      if (toggleRef.current) focusable.push(toggleRef.current);
      menuRef.current
        ?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
        .forEach((node) => focusable.push(node));

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      body.classList.remove("no-scroll");
    };
  }, [open]);

  function closeMenu() {
    document.body.classList.remove("no-scroll");
    setOpen(false);
  }

  return (
    <>
      <m.header
        initial={{ y: -22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.8 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="container-page pt-4 sm:pt-5">
          <div
            className={cn(
              "mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full border border-white/[0.08] px-3 pl-4 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 sm:px-4 sm:pl-5",
              scrolled
                ? "border-white/[0.1] bg-[#0c0c0e]/85 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.9)]"
                : "bg-[#0c0c0e]/55",
            )}
          >
            <Logo />

            <nav aria-label="Primary" className="hidden lg:block">
              <div className="relative">
                <m.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    x: indicator?.x ?? 0,
                    width: indicator?.width ?? 0,
                    opacity: indicator ? 1 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
                  className="pointer-events-none absolute inset-y-1 left-0 rounded-full border border-white/[0.08] bg-white/[0.07]"
                />
                <ul ref={listRef} className="relative flex items-center gap-0.5 p-1">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a
                        ref={(node) => {
                          linkRefs.current[item.id] = node;
                        }}
                        href={item.href}
                        aria-current={active === item.id ? "location" : undefined}
                        className={cn(
                          "relative z-10 flex h-8 items-center rounded-full px-4 text-[13px] tracking-[-0.005em] transition-colors duration-300",
                          active === item.id
                            ? "text-zinc-50"
                            : "text-zinc-400 hover:text-zinc-100",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:text-zinc-50 sm:flex"
              >
                <BrandIcon name="github" className="h-4 w-4" />
              </a>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => (open ? closeMenu() : setOpen(true))}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-zinc-200 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] lg:hidden"
              >
                {open ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#09090B]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-page flex min-h-full flex-1 flex-col justify-between gap-12 pb-10 pt-28 sm:pt-32">
              <m.nav
                aria-label="Mobile"
                initial="hidden"
                animate="visible"
                variants={staggerContainer(0.06, 0.08)}
              >
                <ul className="flex flex-col">
                  {navItems.map((item, index) => (
                    <m.li
                      key={item.id}
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: EASE_OUT },
                        },
                      }}
                      className="border-b border-white/[0.07] first:border-t"
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active === item.id ? "location" : undefined}
                        className="group flex items-center justify-between py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] text-accent-soft">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              "text-[2rem] font-medium tracking-[-0.035em] transition-colors duration-300 sm:text-4xl",
                              active === item.id
                                ? "text-zinc-50"
                                : "text-zinc-400 group-hover:text-zinc-100",
                            )}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-5 w-5 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
                        />
                      </a>
                    </m.li>
                  ))}
                </ul>
              </m.nav>

              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.35 }}
                className="space-y-5"
              >
                <p className="flex items-center gap-2.5 text-xs text-zinc-400">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for opportunities
                </p>
                <div className="flex flex-col gap-2.5 text-sm">
                  <a
                    href={`mailto:${site.email}`}
                    className="w-fit text-zinc-300 transition-colors hover:text-white"
                  >
                    {site.email}
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 text-zinc-300 transition-colors hover:text-white"
                  >
                    <BrandIcon name="github" className="h-4 w-4" />
                    github.com/zyphorzen
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
