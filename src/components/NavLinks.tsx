"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, type NavItem } from "@/content/site";

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-1 rounded bg-sage-light p-1 md:flex">
      {site.nav.map((item) => (
        <li key={item.label}>
          <NavLink item={item} active={isActive(pathname, item.href)} variant="chip" />
        </li>
      ))}
    </ul>
  );
}

export function NavLink({
  item,
  active,
  variant = "list",
  className = "text-sm",
}: {
  item: NavItem;
  active: boolean;
  variant?: "chip" | "list";
  className?: string;
}) {
  const chip = variant === "chip";
  const base = chip ? "block rounded px-4 py-1.5 text-sm font-medium" : className;

  if (item.disabled) {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className={`cursor-not-allowed ${base} ${chip ? "text-forest/40" : "text-muted/50"}`}
      >
        {item.label}
      </span>
    );
  }

  const state = chip
    ? active
      ? "bg-forest text-paper"
      : "text-forest hover:bg-paper hover:text-ink"
    : active
      ? "text-ink underline decoration-clay decoration-2 underline-offset-8"
      : "text-muted underline-offset-8 hover:text-clay";

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`transition-colors ${base} ${state}`}
    >
      {item.label}
    </Link>
  );
}
