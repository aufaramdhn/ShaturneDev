import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ExperienceManager } from "@/components/dashboard/experience-manager";
import { getDashboardExperiences } from "@/lib/dashboard-admin-records";

export default async function ExperiencesDashboardPage() {
  const experiences = await getDashboardExperiences();

  return (
    <DashboardShell
      title="Experiences"
      description="Manage journey logs, companies, dates, and current status."
    >
      <DashboardPanel
        title="Journey Log"
        description="Create, update, and remove public journey log records."
      >
        <ExperienceManager
          initialExperiences={experiences.records}
          isDatabaseBacked={experiences.isDatabaseBacked}
        />
      </DashboardPanel>
    </DashboardShell>
  );
}
