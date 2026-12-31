"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GitHubIcon } from "@/components/ui/icons";
import { navItems, site } from "@/lib/data";
import { springIndicator } from "@/lib/motion";
import { cn } from "@/lib/utils";

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobile menu: scroll lock, initial focus, focus trap, Escape to close. */
  useEffect(() => {
    if (!open) return;

    const body = document.body;
    body.classList.add("no-scroll");

    const raf = window.requestAnimationFrame(() => {
      const first = menuRef.current?.querySelector<HTMLElement>("a[href]");
      first?.focus({ preventScroll: true });
    });

    const desktop = window.matchMedia("(min-width: 768px)");
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onViewportChange);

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
      body.classList.remove("no-scroll");
      window.cancelAnimationFrame(raf);
      desktop.removeEventListener("change", onViewportChange);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          open
            ? "border-paper/15 bg-ink text-paper"
            : scrolled
              ? "border-line bg-paper"
              : "border-transparent bg-paper",
        )}
      >
        <div className="folio-container flex h-16 items-center justify-between gap-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#home"
            aria-label="Zyphorzen — back to top"
            className="flex items-center gap-3 justify-self-start"
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-7 w-7 items-center justify-center font-serif text-[19px] italic leading-none transition-colors duration-300",
                open ? "bg-paper text-ink" : "bg-ink text-paper",
              )}
            >
              Z
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em]">
              Zyphorzen
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-2 text-[13px] tracking-[-0.01em] transition-colors duration-200",
                    isActive ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      transition={springIndicator}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-4">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 text-[13px] text-muted transition-colors duration-200 hover:text-ink md:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors duration-200 md:hidden",
                open
                  ? "border-paper/25 text-paper hover:border-paper/60"
                  : "border-line text-ink hover:border-ink/40",
              )}
            >
              {open ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink text-paper md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="folio-container flex min-h-dvh flex-col justify-between gap-10 pb-8 pt-24">
              <nav aria-label="Mobile" className="border-t border-paper/15">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-paper/15 py-5"
                  >
                    <span className="font-serif text-[2.5rem] leading-none tracking-[-0.02em] text-paper">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-paper/40"
                    />
                  </a>
                ))}
              </nav>

              <div className="space-y-4 border-t border-paper/15 pt-6">
                <p className="flex items-center gap-2.5 text-[13px] text-paper/60">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent-bright"
                  />
                  {site.availability}
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="block font-serif text-[1.35rem] leading-none text-paper"
                >
                  {site.email}
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/75"
                >
                  <GitHubIcon className="h-4 w-4" />
                  {site.githubLabel}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
