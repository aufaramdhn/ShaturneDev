import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ProjectManager } from "@/components/dashboard/project-manager";
import { getDashboardProjects } from "@/lib/dashboard-admin-records";

export default async function ProjectsDashboardPage() {
  const projects = await getDashboardProjects();

  return (
    <DashboardShell
      title="Projects"
      description="Create, edit, feature, archive, and publish portfolio projects."
    >
      <DashboardPanel
        title="Project Registry"
        description="Create, update, feature, archive, and remove project records."
      >
        <ProjectManager
          initialProjects={projects.records}
          isDatabaseBacked={projects.isDatabaseBacked}
        />
      </DashboardPanel>
    </DashboardShell>
  );
}
