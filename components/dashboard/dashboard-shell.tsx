import { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";

type DashboardShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function DashboardShell({
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    <div className="dashboard-mobile-shell min-h-screen overflow-x-hidden bg-space-black text-star-white">
      <div className="star-field fixed inset-0 opacity-20" aria-hidden="true" />
      <div className="hud-grid fixed inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="relative grid min-h-screen min-w-0 grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <DashboardSidebar />
        <div className="min-w-0">
          <DashboardTopbar title={title} description={description} />
          <main className="min-w-0 px-4 py-5 sm:px-5 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
