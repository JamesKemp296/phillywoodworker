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
    <ul className="hidden items-center gap-8 md:flex">
      {site.nav.map((item) => (
        <li key={item.label}>
          <NavLink item={item} active={isActive(pathname, item.href)} />
        </li>
      ))}
    </ul>
  );
}

export function NavLink({
  item,
  active,
  className = "",
}: {
  item: NavItem;
  active: boolean;
  className?: string;
}) {
  if (item.disabled) {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className={`cursor-not-allowed text-sm tracking-wide text-muted/50 ${className}`}
      >
        {item.label}
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`text-sm tracking-wide underline-offset-8 transition-colors hover:text-wood ${
        active ? "text-ink underline decoration-wood decoration-2" : "text-muted"
      } ${className}`}
    >
      {item.label}
    </Link>
  );
}
