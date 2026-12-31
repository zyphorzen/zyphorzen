import { GitHubIcon } from "@/components/ui/icons";
import { BackToTop } from "@/components/ui/back-to-top";
import { navItems, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="folio-container border-t border-paper/15 py-8 sm:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Zyphorzen — back to top"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center bg-paper font-serif text-[19px] italic leading-none text-ink"
              >
                Z
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em]">
                Zyphorzen
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/55">
              {site.name} — Fullstack Developer &amp; Software Engineer.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-paper/65"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors duration-200 hover:text-paper"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-paper"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zyphorzen. Built with Next.js and Motion.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
