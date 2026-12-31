import { ArrowUpRight } from "lucide-react";
import { BackToTop } from "@/components/ui/back-to-top";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="container-page py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <Logo label="Zyphorzen — back to top" />
            <p className="pl-[42px] text-xs text-zinc-500">
              Fullstack Developer & Software Engineer
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-300"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-100"
            >
              Email
            </a>
            <BackToTop />
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zyphorzen. All rights reserved.</p>
          <p className="text-zinc-600">
            Designed &amp; built by Muhammad Syamsu Niam.
          </p>
        </div>
      </div>
    </footer>
  );
}
