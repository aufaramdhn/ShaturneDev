import { z } from "zod";

const optionalUrl = z
  .string()
  .url()
  .or(z.literal(""))
  .optional()
  .transform((value) => (value ? value : undefined));

const nullableDate = z
  .string()
  .date()
  .nullable()
  .optional()
  .transform((value) => (value ? new Date(value) : null));

export const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  subject: z.string().trim().min(3),
  message: z.string().trim().min(10),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  description: z.string().trim().min(10),
  content: z.string().optional(),
  imageUrl: optionalUrl,
  demoUrl: optionalUrl,
  repoUrl: optionalUrl,
  category: z.string().trim().optional(),
  techStack: z.array(z.string().trim().min(1)).default([]),
  isFeatured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
});

export const updateProjectSchema = projectSchema.partial();

export const skillSchema = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  icon: z.string().trim().optional(),
  level: z.number().int().min(0).max(100).nullable().optional(),
  order: z.number().int().min(0).default(0),
});

export const updateSkillSchema = skillSchema.partial();

export const serviceSchema = z.object({
  title: z.string().trim().min(2),
  description: z.string().trim().min(10),
  icon: z.string().trim().optional(),
  order: z.number().int().min(0).default(0),
});

export const updateServiceSchema = serviceSchema.partial();

export const experienceSchema = z.object({
  title: z.string().trim().min(2),
  company: z.string().trim().nullable().optional(),
  description: z.string().trim().min(10),
  startDate: nullableDate,
  endDate: nullableDate,
  isCurrent: z.boolean().default(false),
});

export const updateExperienceSchema = experienceSchema.partial();
