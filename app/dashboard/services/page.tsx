import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ServiceManager } from "@/components/dashboard/service-manager";
import { getDashboardServices } from "@/lib/dashboard-admin-records";

export default async function ServicesDashboardPage() {
  const services = await getDashboardServices();

  return (
    <DashboardShell
      title="Services"
      description="Manage service offers shown in the Development Services section."
    >
      <DashboardPanel
        title="Service Matrix"
        description="Create, update, reorder, and remove public service offers."
      >
        <ServiceManager
          initialServices={services.records}
          isDatabaseBacked={services.isDatabaseBacked}
        />
      </DashboardPanel>
    </DashboardShell>
  );
}
