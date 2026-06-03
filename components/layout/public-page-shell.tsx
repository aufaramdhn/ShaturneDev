import { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

type PublicPageShellProps = {
  children: ReactNode;
};

export function PublicPageShell({ children }: PublicPageShellProps) {
  return (
    <div className="min-h-screen overflow-hidden bg-space-black text-star-white">
      <SiteNav />
      {children}
      <SiteFooter />
    </div>
  );
}
