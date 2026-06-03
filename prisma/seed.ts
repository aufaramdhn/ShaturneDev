import "dotenv/config";

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run prisma/seed.ts.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg(databaseUrl),
});

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;

  return `scrypt:${salt}:${derivedKey.toString("hex")}`;
}

const skills = [
  { name: "HTML", category: "Frontend", icon: "code", level: 90, order: 1 },
  { name: "CSS", category: "Frontend", icon: "palette", level: 90, order: 2 },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "braces",
    level: 88,
    order: 3,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "file-code",
    level: 85,
    order: 4,
  },
  { name: "React", category: "Frontend", icon: "atom", level: 86, order: 5 },
  {
    name: "Next.js",
    category: "Frontend",
    icon: "triangle",
    level: 84,
    order: 6,
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: "server",
    level: 80,
    order: 7,
  },
  {
    name: "PostgreSQL",
    category: "Database",
    icon: "database",
    level: 78,
    order: 8,
  },
  {
    name: "Prisma",
    category: "Database",
    icon: "layers",
    level: 82,
    order: 9,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: "wind",
    level: 88,
    order: 10,
  },
];

const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, interactive, and modern user interfaces using React, Next.js, and Tailwind CSS.",
    icon: "monitor-cog",
    order: 1,
  },
  {
    title: "Backend API Development",
    description:
      "Creating secure and scalable backend APIs for handling data, authentication, and business logic.",
    icon: "server-cog",
    order: 2,
  },
  {
    title: "Dashboard / Admin Panel",
    description:
      "Developing custom dashboards to manage content, monitor data, and control application features.",
    icon: "layout-dashboard",
    order: 3,
  },
  {
    title: "Database Design",
    description:
      "Designing structured and maintainable database schemas for fullstack applications.",
    icon: "database-zap",
    order: 4,
  },
  {
    title: "Deployment",
    description:
      "Deploying web applications to production with proper environment configuration and hosting setup.",
    icon: "cloud-upload",
    order: 5,
  },
];

const experiences = [
  {
    title: "Frontend Foundation",
    company: "ShaturneDev",
    description:
      "Building responsive interfaces with React, Next.js, Tailwind CSS, and polished interaction details.",
    startDate: new Date("2024-01-01"),
    isCurrent: false,
  },
  {
    title: "Fullstack Systems",
    company: "ShaturneDev",
    description:
      "Designing APIs, database schemas, and admin flows for maintainable fullstack products.",
    startDate: new Date("2025-01-01"),
    isCurrent: true,
  },
];

const projects = [
  {
    title: "Portfolio Website",
    slug: "portfolio-website",
    description:
      "Modern portfolio website with a cinematic landing page, 3D Saturn hero, and fullstack dashboard foundation.",
    content:
      "A personal portfolio built with Next.js, TypeScript, Tailwind CSS, React Three Fiber, Prisma, and PostgreSQL.",
    category: "Fullstack",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    isFeatured: true,
    status: "PUBLISHED" as const,
  },
  {
    title: "Fullstack Dashboard",
    slug: "fullstack-dashboard",
    description:
      "A dashboard concept for managing projects, skills, services, experiences, and contact messages.",
    content:
      "A CMS-style admin interface designed for portfolio content operations.",
    category: "Dashboard",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Zod"],
    isFeatured: true,
    status: "PUBLISHED" as const,
  },
  {
    title: "Game Project",
    slug: "game-project",
    description:
      "Interactive game experiment focused on browser-based mechanics and responsive controls.",
    category: "Experiment",
    techStack: ["React", "TypeScript", "Canvas"],
    isFeatured: false,
    status: "DRAFT" as const,
  },
  {
    title: "Machine Learning Project",
    slug: "machine-learning-project",
    description:
      "Learning project exploring data processing, model workflows, and useful interface presentation.",
    category: "Experiment",
    techStack: ["Python", "API", "Dashboard"],
    isFeatured: false,
    status: "DRAFT" as const,
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_SEED_EMAIL ?? "admin@shaturnedev.local";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD ?? "ChangeMe123!";

  await prisma.user.upsert({
    create: {
      email: adminEmail,
      name: "ShaturneDev Admin",
      password: await hashPassword(adminPassword),
    },
    update: {
      name: "ShaturneDev Admin",
    },
    where: {
      email: adminEmail,
    },
  });

  await prisma.skill.deleteMany({
    where: {
      name: {
        in: skills.map((skill) => skill.name),
      },
    },
  });
  await prisma.skill.createMany({ data: skills });

  await prisma.service.deleteMany({
    where: {
      title: {
        in: services.map((service) => service.title),
      },
    },
  });
  await prisma.service.createMany({ data: services });

  await prisma.experience.deleteMany({
    where: {
      title: {
        in: experiences.map((experience) => experience.title),
      },
    },
  });
  await prisma.experience.createMany({ data: experiences });

  for (const project of projects) {
    await prisma.project.upsert({
      create: project,
      update: project,
      where: {
        slug: project.slug,
      },
    });
  }

  console.log(`Seed complete. Admin email: ${adminEmail}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
