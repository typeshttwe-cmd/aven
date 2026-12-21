"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { Wordmark } from "./wordmark";

type SiteHeaderProps = {
  homeHref: string;
  nav: Dictionary["nav"];
  labels: Dictionary["ui"];
};

export function SiteHeader({ homeHref, nav, labels }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-ink"
      onKeyDown={closeOnEscape}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link
          href={homeHref}
          aria-label={labels.homeLink}
          className="py-3"
          onClick={() => setOpen(false)}
        >
          <Wordmark className="h-5 w-auto" />
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="-mr-3 min-h-12 px-3 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? labels.closeMenu : labels.openMenu}
        </button>
        <nav
          id="site-nav"
          aria-label={labels.mainNavigation}
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-line bg-ink md:static md:block md:border-0`}
        >
          <ul className="shell flex flex-col py-4 md:flex-row md:gap-9 md:p-0">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-2xl font-semibold transition-colors hover:text-accent md:text-base md:font-medium ${active ? "text-accent" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
