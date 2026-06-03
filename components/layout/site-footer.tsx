import Link from "next/link";

import { SignalWave, StarlightField } from "@/components/shared/cosmic-ambience";
import { footerNavItems } from "@/config/navigation.config";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border-glow bg-space-black px-6 py-12 md:px-16">
      <StarlightField className="opacity-40" count={14} seed={72} />
      <SignalWave className="footer-signal-wave" />
      <div className="relative z-[1] mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link
          href="/"
          className="font-display text-2xl font-bold uppercase tracking-[0.24em] text-saturn-cyan"
        >
          {siteConfig.name}
        </Link>
        <div className="flex flex-wrap gap-5">
          {footerNavItems.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-label text-xs font-bold uppercase tracking-[0.18em] text-muted-gray transition hover:text-saturn-cyan"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="font-label max-w-xs text-xs uppercase tracking-[0.16em] text-muted-gray md:text-right">
          2026 {siteConfig.name} {"//"} All systems operational
        </p>
      </div>
    </footer>
  );
}
