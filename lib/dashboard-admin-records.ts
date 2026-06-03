import {
  dashboardMessages,
  dashboardExperiences,
  dashboardProjects,
  dashboardServices,
  dashboardSkills,
} from "@/lib/dashboard-data";
import { formatProjectStatus } from "@/lib/dashboard-form-utils";
import { getPrisma } from "@/lib/prisma";

export type ProjectRecord = {
  category: string;
  demoUrl: string;
  description: string;
  id: string;
  isFeatured: boolean;
  repoUrl: string;
  slug: string;
  status: "ARCHIVED" | "DRAFT" | "PUBLISHED";
  techStack: string[];
  title: string;
  updatedAt: string;
};

export type SkillRecord = {
  category: string;
  icon: string;
  id: string;
  level: number | null;
  name: string;
  order: number;
};

export type MessageRecord = {
  createdAt: string;
  email: string;
  id: string;
  isRead: boolean;
  message: string;
  name: string;
  subject: string;
};

export type ServiceRecord = {
  description: string;
  icon: string;
  id: string;
  order: number;
  title: string;
};

export type ExperienceRecord = {
  company: string;
  description: string;
  endDate: string;
  id: string;
  isCurrent: boolean;
  startDate: string;
  title: string;
};

export type AdminRecords<T> = {
  isDatabaseBacked: boolean;
  records: T[];
};

const fallbackProjects: ProjectRecord[] = dashboardProjects.map((project, index) => ({
  category: project.category,
  demoUrl: "",
  description: "Static preview row. Configure the database to edit this record.",
  id: `fallback-project-${index}`,
  isFeatured: index === 0,
  repoUrl: "",
  slug: project.title.toLowerCase().replaceAll(" ", "-"),
  status: project.status.toUpperCase() as ProjectRecord["status"],
  techStack: [],
  title: project.title,
  updatedAt: project.updatedAt,
}));

const fallbackSkills: SkillRecord[] = dashboardSkills.map((skill, index) => ({
  category: skill.category,
  icon: "",
  id: `fallback-skill-${index}`,
  level: Number(skill.level),
  name: skill.name,
  order: Number(skill.order),
}));

const fallbackMessages: MessageRecord[] = dashboardMessages.map(
  (message, index) => ({
    createdAt: message.createdAt,
    email: message.email,
    id: `fallback-message-${index}`,
    isRead: message.status === "Read",
    message: "Static preview message. Configure the database to read the full inbox.",
    name: message.name,
    subject: message.subject,
  }),
);

const fallbackServices: ServiceRecord[] = dashboardServices.map(
  (service, index) => ({
    description:
      "Static preview service. Configure the database to edit this service.",
    icon: service.icon,
    id: `fallback-service-${index}`,
    order: Number(service.order),
    title: service.title,
  }),
);

const fallbackExperiences: ExperienceRecord[] = dashboardExperiences.map(
  (experience, index) => ({
    company: experience.company,
    description:
      "Static preview experience. Configure the database to edit this journey log.",
    endDate: "",
    id: `fallback-experience-${index}`,
    isCurrent: experience.status === "Current",
    startDate: "",
    title: experience.title,
  }),
);

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export async function getDashboardProjects(): Promise<
  AdminRecords<ProjectRecord>
> {
  if (!process.env.DATABASE_URL) {
    return {
      isDatabaseBacked: false,
      records: fallbackProjects,
    };
  }

  try {
    const prisma = getPrisma();
    const projects = await prisma.project.findMany({
      orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
    });

    return {
      isDatabaseBacked: true,
      records: projects.map((project) => ({
        category: project.category ?? "",
        demoUrl: project.demoUrl ?? "",
        description: project.description,
        id: project.id,
        isFeatured: project.isFeatured,
        repoUrl: project.repoUrl ?? "",
        slug: project.slug,
        status: project.status,
        techStack: project.techStack,
        title: project.title,
        updatedAt: formatDate(project.updatedAt),
      })),
    };
  } catch (error) {
    console.warn("Falling back to static dashboard projects.", error);

    return {
      isDatabaseBacked: false,
      records: fallbackProjects.map((project) => ({
        ...project,
        status: formatProjectStatus(project.status).toUpperCase() as ProjectRecord["status"],
      })),
    };
  }
}

export async function getDashboardSkills(): Promise<AdminRecords<SkillRecord>> {
  if (!process.env.DATABASE_URL) {
    return {
      isDatabaseBacked: false,
      records: fallbackSkills,
    };
  }

  try {
    const prisma = getPrisma();
    const skills = await prisma.skill.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
    });

    return {
      isDatabaseBacked: true,
      records: skills.map((skill) => ({
        category: skill.category,
        icon: skill.icon ?? "",
        id: skill.id,
        level: skill.level,
        name: skill.name,
        order: skill.order,
      })),
    };
  } catch (error) {
    console.warn("Falling back to static dashboard skills.", error);

    return {
      isDatabaseBacked: false,
      records: fallbackSkills,
    };
  }
}

export async function getDashboardMessages(): Promise<
  AdminRecords<MessageRecord>
> {
  if (!process.env.DATABASE_URL) {
    return {
      isDatabaseBacked: false,
      records: fallbackMessages,
    };
  }

  try {
    const prisma = getPrisma();
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });

    return {
      isDatabaseBacked: true,
      records: messages.map((message) => ({
        createdAt: formatDate(message.createdAt),
        email: message.email,
        id: message.id,
        isRead: message.isRead,
        message: message.message,
        name: message.name,
        subject: message.subject,
      })),
    };
  } catch (error) {
    console.warn("Falling back to static dashboard messages.", error);

    return {
      isDatabaseBacked: false,
      records: fallbackMessages,
    };
  }
}

function formatDateInput(date: Date | null) {
  return date ? date.toISOString().slice(0, 10) : "";
}

export async function getDashboardServices(): Promise<
  AdminRecords<ServiceRecord>
> {
  if (!process.env.DATABASE_URL) {
    return { isDatabaseBacked: false, records: fallbackServices };
  }

  try {
    const prisma = getPrisma();
    const services = await prisma.service.findMany({
      orderBy: [{ order: "asc" }, { title: "asc" }],
    });

    return {
      isDatabaseBacked: true,
      records: services.map((service) => ({
        description: service.description,
        icon: service.icon ?? "",
        id: service.id,
        order: service.order,
        title: service.title,
      })),
    };
  } catch (error) {
    console.warn("Falling back to static dashboard services.", error);

    return { isDatabaseBacked: false, records: fallbackServices };
  }
}

export async function getDashboardExperiences(): Promise<
  AdminRecords<ExperienceRecord>
> {
  if (!process.env.DATABASE_URL) {
    return { isDatabaseBacked: false, records: fallbackExperiences };
  }

  try {
    const prisma = getPrisma();
    const experiences = await prisma.experience.findMany({
      orderBy: [{ startDate: "desc" }, { createdAt: "desc" }],
    });

    return {
      isDatabaseBacked: true,
      records: experiences.map((experience) => ({
        company: experience.company ?? "",
        description: experience.description,
        endDate: formatDateInput(experience.endDate),
        id: experience.id,
        isCurrent: experience.isCurrent,
        startDate: formatDateInput(experience.startDate),
        title: experience.title,
      })),
    };
  } catch (error) {
    console.warn("Falling back to static dashboard experiences.", error);

    return { isDatabaseBacked: false, records: fallbackExperiences };
  }
}
