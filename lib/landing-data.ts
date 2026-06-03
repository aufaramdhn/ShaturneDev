import { getPrisma } from "@/lib/prisma";

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type LandingProject = {
  category: string;
  demoUrl?: string | null;
  description: string;
  featured: boolean;
  repoUrl?: string | null;
  tech: string[];
  title: string;
};

export type LandingService = {
  description: string;
  icon?: string | null;
  title: string;
};

export type LandingJourney = {
  description: string;
  icon?: string | null;
  period: string;
  title: string;
};

export type LandingContent = {
  journeys: LandingJourney[];
  projects: LandingProject[];
  services: LandingService[];
  skillGroups: SkillGroup[];
};

const fallbackContent: LandingContent = {
  skillGroups: [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Route Handlers", "REST APIs", "Auth.js"],
    },
    {
      title: "Database",
      skills: ["PostgreSQL", "Prisma", "Schema Design", "Seed Data"],
    },
    {
      title: "3D & Motion",
      skills: ["Three.js", "React Three Fiber", "Drei", "Framer Motion"],
    },
    {
      title: "Tools",
      skills: ["Git", "Vercel", "Cloudinary", "UploadThing"],
    },
    {
      title: "Design",
      skills: ["HUD UI", "Responsive Layout", "Accessibility", "Polish"],
    },
  ],
  projects: [
    {
      title: "Portfolio Website",
      category: "Fullstack",
      description:
        "A cinematic portfolio with public landing pages, admin dashboard, and content management workflow.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      featured: true,
    },
    {
      title: "Fullstack Dashboard",
      category: "Dashboard",
      description:
        "A control center concept for managing projects, skills, services, and contact transmissions.",
      tech: ["Prisma", "PostgreSQL", "Auth.js"],
      featured: true,
    },
    {
      title: "3D Web Experiment",
      category: "Interactive",
      description:
        "A WebGL-ready visual system for space scenes, motion layers, and immersive front-end details.",
      tech: ["Three.js", "R3F", "Drei"],
      featured: false,
    },
  ],
  services: [
    {
      title: "Frontend Development",
      icon: "monitor-cog",
      description:
        "Building responsive, interactive, and modern user interfaces using React, Next.js, and Tailwind CSS.",
    },
    {
      title: "Backend API Development",
      icon: "server-cog",
      description:
        "Creating secure and scalable backend APIs for handling data, authentication, and business logic.",
    },
    {
      title: "Dashboard / Admin Panel",
      icon: "layout-dashboard",
      description:
        "Developing custom dashboards to manage content, monitor data, and control application features.",
    },
    {
      title: "Database Design",
      icon: "database-zap",
      description:
        "Designing structured and maintainable database schemas for fullstack applications.",
    },
    {
      title: "Deployment",
      icon: "cloud-upload",
      description:
        "Deploying web applications to production with proper environment configuration and hosting setup.",
    },
  ],
  journeys: [
    {
      period: "Phase 01",
      title: "Frontend Foundation",
      icon: "code",
      description:
        "Building responsive interfaces with React, Next.js, Tailwind CSS, and polished interaction details.",
    },
    {
      period: "Phase 02",
      title: "Backend Systems",
      icon: "database",
      description:
        "Designing APIs, database schemas, and admin flows that keep fullstack products maintainable.",
    },
    {
      period: "Phase 03",
      title: "Control Center",
      icon: "shield-check",
      description:
        "Creating dashboards, content workflows, and protected admin experiences for real product operations.",
    },
    {
      period: "Phase 04",
      title: "Launch Ready",
      icon: "rocket",
      description:
        "Preparing projects for production with deployment, optimization, accessibility, and final QA.",
    },
  ],
};

function groupSkillsByCategory(
  skills: Array<{ category: string; name: string }>,
): SkillGroup[] {
  const grouped = new Map<string, string[]>();

  for (const skill of skills) {
    const current = grouped.get(skill.category) ?? [];
    current.push(skill.name);
    grouped.set(skill.category, current);
  }

  return Array.from(grouped.entries()).map(([title, groupedSkills]) => ({
    title,
    skills: groupedSkills,
  }));
}

function formatPeriod(startDate: Date | null, isCurrent: boolean) {
  if (isCurrent) {
    return "Current";
  }

  if (!startDate) {
    return "Journey";
  }

  return String(startDate.getFullYear());
}

export async function getLandingContent(): Promise<LandingContent> {
  if (!process.env.DATABASE_URL) {
    return fallbackContent;
  }

  try {
    const prisma = getPrisma();
    const [skills, projects, services, experiences] = await Promise.all([
      prisma.skill.findMany({
        orderBy: [{ category: "asc" }, { order: "asc" }, { name: "asc" }],
      }),
      prisma.project.findMany({
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        take: 3,
        where: {
          status: "PUBLISHED",
        },
      }),
      prisma.service.findMany({
        orderBy: [{ order: "asc" }, { title: "asc" }],
      }),
      prisma.experience.findMany({
        orderBy: [{ startDate: "asc" }, { createdAt: "asc" }],
        take: 4,
      }),
    ]);

    return {
      skillGroups: skills.length
        ? groupSkillsByCategory(skills)
        : fallbackContent.skillGroups,
      projects: projects.length
        ? projects.map((project) => ({
            category: project.category ?? "Project",
            demoUrl: project.demoUrl,
            description: project.description,
            featured: project.isFeatured,
            repoUrl: project.repoUrl,
            tech: project.techStack,
            title: project.title,
          }))
        : fallbackContent.projects,
      services: services.length
        ? services.map((service) => ({
            description: service.description,
            icon: service.icon,
            title: service.title,
          }))
        : fallbackContent.services,
      journeys: experiences.length
        ? experiences.map((experience) => ({
            description: experience.description,
            icon: experience.isCurrent ? "rocket" : "code",
            period: formatPeriod(experience.startDate, experience.isCurrent),
            title: experience.title,
          }))
        : fallbackContent.journeys,
    };
  } catch (error) {
    console.warn("Falling back to static landing content.", error);

    return fallbackContent;
  }
}
