"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { NavLink, isActive } from "./NavLinks";

export function MobileNav() {
  const pathname = usePathname();
  // Tracking the path the menu was opened on closes it automatically after navigation.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenedOn(open ? null : pathname)}
        className="flex h-10 w-10 items-center justify-center rounded bg-sage-light text-forest transition-colors hover:bg-forest hover:text-paper"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <ul
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b-4 border-forest bg-paper px-6 pb-6 pt-2"
        >
          {site.nav.map((item) => (
            <li key={item.label} className="border-b border-line last:border-0">
              <NavLink
                item={item}
                active={isActive(pathname, item.href)}
                className="block py-4 font-display text-2xl"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
