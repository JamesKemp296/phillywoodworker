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
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
          {site.name}
        </Link>
        <NavLinks />
        <MobileNav />
      </nav>
    </header>
  );
}
