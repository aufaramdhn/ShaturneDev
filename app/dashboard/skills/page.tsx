import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SkillManager } from "@/components/dashboard/skill-manager";
import { getDashboardSkills } from "@/lib/dashboard-admin-records";

export default async function SkillsDashboardPage() {
  const skills = await getDashboardSkills();

  return (
    <DashboardShell
      title="Skills"
      description="Manage technology groups, skill level, icon name, and ordering."
    >
      <DashboardPanel
        title="Tech Arsenal"
        description="Create, update, reorder, and remove technology records."
      >
        <SkillManager
          initialSkills={skills.records}
          isDatabaseBacked={skills.isDatabaseBacked}
        />
      </DashboardPanel>
    </DashboardShell>
  );
}
