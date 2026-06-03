import { DashboardPanel } from "@/components/dashboard/dashboard-panel";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { MessageManager } from "@/components/dashboard/message-manager";
import { getDashboardMessages } from "@/lib/dashboard-admin-records";

export default async function MessagesDashboardPage() {
  const messages = await getDashboardMessages();

  return (
    <DashboardShell
      title="Messages"
      description="Read, mark, and delete incoming contact transmissions."
    >
      <DashboardPanel
        title="Transmission Inbox"
        description="Review, mark as read, and delete incoming contact form submissions."
      >
        <MessageManager
          initialMessages={messages.records}
          isDatabaseBacked={messages.isDatabaseBacked}
        />
      </DashboardPanel>
    </DashboardShell>
  );
}
