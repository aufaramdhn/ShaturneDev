"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid2X2, Menu, X } from "lucide-react";
import { useRef } from "react";

import { publicNavItems } from "@/config/navigation.config";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    menuRef.current?.removeAttribute("open");
  }

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-10">
      <nav className="site-nav-shell mx-auto flex max-w-[1840px] items-center justify-between border border-border-glow bg-space-black/65 px-4 py-3 shadow-[0_0_34px_rgba(34,211,238,0.08)] backdrop-blur-xl md:px-7">
        <Link
          href="/"
          className="font-display text-xl font-bold uppercase tracking-[0.24em] text-star-white transition duration-300 hover:text-saturn-cyan md:text-3xl"
          aria-label="ShaturneDev home"
        >
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {publicNavItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nav-link font-label rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-gray transition hover:text-saturn-cyan",
                  active && "nav-link-active text-saturn-cyan",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-1">
          <details className="nav-disclosure relative" ref={menuRef}>
            <summary className="hud-control font-label inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm bg-star-white px-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-saturn-cyan [&::-webkit-details-marker]:hidden">
              <Grid2X2 className="menu-open-icon hidden size-4 sm:block" />
              <Menu className="menu-open-icon size-4 sm:hidden" />
              <X className="menu-close-icon hidden size-4" />
              <span>Menu</span>
            </summary>
            <div className="nav-panel mobile-nav-panel fixed inset-x-4 top-24 border border-border-glow bg-space-black/95 p-2 shadow-[0_24px_70px_rgba(2,6,23,0.8),0_0_36px_rgba(34,211,238,0.12)] backdrop-blur-xl md:absolute md:inset-x-auto md:right-0 md:top-[calc(100%+0.75rem)] md:w-[min(18rem,calc(100vw-2rem))]">
              {publicNavItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={`menu-${item.href}`}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                    className={cn(
                      "nav-panel-link font-label flex min-h-11 items-center justify-between border border-transparent px-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-gray transition hover:border-border-glow hover:bg-saturn-cyan/10 hover:text-saturn-cyan",
                      active &&
                        "border-border-glow bg-saturn-cyan/10 text-saturn-cyan",
                    )}
                  >
                    {item.label}
                    <span className="text-saturn-cyan">+</span>
                  </Link>
                );
              })}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
