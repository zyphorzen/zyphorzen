import { BackToTop } from "@/components/ui/back-to-top";
import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="folio-container">
        <div className="flex flex-col gap-4 border-t border-paper/15 py-7 text-[13px] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.brand} — {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
