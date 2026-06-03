import {
  dashboardMessages,
  dashboardProjects,
  dashboardStats,
} from "@/lib/dashboard-data";
import { getPrisma } from "@/lib/prisma";

type DashboardStat = {
  detail: string;
  label: string;
  value: string;
};

type DashboardProjectRow = {
  category: string;
  status: string;
  title: string;
  updatedAt: string;
};

type DashboardMessageRow = {
  createdAt: string;
  name: string;
  status: string;
  subject: string;
};

type DashboardOverview = {
  messages: DashboardMessageRow[];
  projects: DashboardProjectRow[];
  stats: DashboardStat[];
};

const fallbackOverview: DashboardOverview = {
  messages: dashboardMessages,
  projects: dashboardProjects,
  stats: dashboardStats,
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export async function getDashboardOverview(): Promise<DashboardOverview> {
  if (!process.env.DATABASE_URL) {
    return fallbackOverview;
  }

  try {
    const prisma = getPrisma();
    const [
      totalProjects,
      featuredProjects,
      totalSkills,
      totalServices,
      totalMessages,
      unreadMessages,
      projects,
      messages,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { isFeatured: true } }),
      prisma.skill.count(),
      prisma.service.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.project.findMany({
        orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
        take: 3,
      }),
      prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
    ]);

    return {
      stats: [
        {
          label: "Total Projects",
          value: String(totalProjects),
          detail: `${featuredProjects} featured deployments`,
        },
        {
          label: "Total Skills",
          value: String(totalSkills),
          detail: "Active tech arsenal",
        },
        {
          label: "Services",
          value: String(totalServices),
          detail: "Public offer stack",
        },
        {
          label: "Messages",
          value: String(totalMessages),
          detail: `${unreadMessages} unread transmissions`,
        },
      ],
      projects: projects.length
        ? projects.map((project) => ({
            category: project.category ?? "Project",
            status: project.status.toLowerCase(),
            title: project.title,
            updatedAt: formatDate(project.updatedAt),
          }))
        : fallbackOverview.projects,
      messages: messages.length
        ? messages.map((message) => ({
            createdAt: formatDate(message.createdAt),
            name: message.name,
            status: message.isRead ? "Read" : "Unread",
            subject: message.subject,
          }))
        : fallbackOverview.messages,
    };
  } catch (error) {
    console.warn("Falling back to static dashboard overview.", error);

    return fallbackOverview;
  }
}
