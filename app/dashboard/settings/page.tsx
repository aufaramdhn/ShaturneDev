import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SettingsForm } from "@/components/dashboard/settings-form";

export default function SettingsDashboardPage() {
  return (
    <DashboardShell
      title="Settings"
      description="Prepare profile, social links, and public portfolio identity."
    >
      <DashboardPanel
        title="Profile Signal"
        description="Update local profile, social links, and public portfolio identity."
      >
        <SettingsForm />
      </DashboardPanel>
    </DashboardShell>
  );
}
