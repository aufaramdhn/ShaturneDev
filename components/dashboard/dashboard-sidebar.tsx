import Link from "next/link";
import {
  BarChart3,
  BriefcaseBusiness,
  FolderKanban,
  MessageSquare,
  Orbit,
  Settings,
  Shield,
  Sparkles,
} from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { dashboardNavItems } from "@/lib/dashboard-data";

const icons = {
  Overview: BarChart3,
  Projects: FolderKanban,
  Skills: Sparkles,
  Services: BriefcaseBusiness,
  Experiences: Orbit,
  Messages: MessageSquare,
  Settings,
};

export function DashboardSidebar() {
  return (
    <aside className="sticky top-0 z-40 min-w-0 overflow-hidden border-b border-border-glow bg-space-black/92 p-4 backdrop-blur-xl lg:min-h-screen lg:border-b-0 lg:border-r lg:p-5">
      <div className="flex min-w-0 items-center justify-between gap-4 lg:block">
        <Link
          href="/"
          className="font-display block truncate text-lg font-bold uppercase tracking-[0.18em] text-saturn-cyan sm:text-xl sm:tracking-[0.22em]"
        >
          SHATURNEDEV
        </Link>
        <div className="font-label hidden items-center gap-2 rounded-sm border border-border-glow bg-slate-950/70 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted-gray sm:flex lg:mt-5">
          <Shield className="size-4 text-saturn-cyan" />
          Admin Only
        </div>
      </div>
      <nav className="dashboard-mobile-nav dashboard-scrollbar mt-5 flex max-w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible lg:pb-0">
        {dashboardNavItems.map((item) => {
          const Icon = icons[item.label as keyof typeof icons];

          return (
            <Link
              key={item.href}
              href={item.href}
              className="font-label inline-flex min-h-11 shrink-0 items-center gap-3 rounded-sm border border-border-glow/30 bg-slate-950/45 px-3 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray transition hover:border-border-glow hover:bg-saturn-cyan/10 hover:text-saturn-cyan lg:border-transparent lg:bg-transparent"
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <LogoutButton />
    </aside>
  );
}
