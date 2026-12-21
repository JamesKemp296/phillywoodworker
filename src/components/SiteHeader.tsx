import Link from "next/link";
import { site } from "@/content/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-ink"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded bg-forest font-display text-sm text-paper transition-colors group-hover:bg-clay"
          >
            PW
          </span>
          {site.name}
        </Link>
        <NavLinks />
        <MobileNav />
      </nav>
    </header>
  );
}
