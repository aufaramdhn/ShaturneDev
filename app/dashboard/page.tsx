import { FolderKanban, MessageSquare, Sparkles, Wrench } from "lucide-react";

import { ContentTable } from "@/components/dashboard/content-table";
import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { getDashboardOverview } from "@/lib/dashboard-overview";

const statIcons = [FolderKanban, Sparkles, Wrench, MessageSquare];

export default async function DashboardPage() {
  const overview = await getDashboardOverview();

  return (
    <DashboardShell
      title="Control Center"
      description="Manage your portfolio content and monitor incoming messages from one place."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {overview.stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            {...stat}
            icon={statIcons[index] ?? FolderKanban}
          />
        ))}
      </div>
      <div className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <DashboardPanel
          title="Featured Projects"
          description="Latest portfolio deployments prepared for the public orbit."
        >
          <ContentTable
            columns={["Title", "Category", "Status", "Updated"]}
            rows={overview.projects.map((project) => ({
              Title: project.title,
              Category: project.category,
              Status: project.status,
              Updated: project.updatedAt,
            }))}
          />
        </DashboardPanel>
        <DashboardPanel
          title="Recent Messages"
          description="Incoming contact transmissions waiting in the queue."
        >
          <ContentTable
            columns={["Name", "Subject", "Status", "Created"]}
            rows={overview.messages.map((message) => ({
              Name: message.name,
              Subject: message.subject,
              Status: message.status,
              Created: message.createdAt,
            }))}
          />
        </DashboardPanel>
      </div>
    </DashboardShell>
  );
}
