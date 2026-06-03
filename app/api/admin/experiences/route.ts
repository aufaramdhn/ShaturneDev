import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson, validationErrorJson } from "@/lib/api";
import { experienceSchema } from "@/lib/api-schemas";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const prisma = getPrisma();
    const experiences = await prisma.experience.findMany({
      orderBy: { createdAt: "desc" },
    });

    return successJson(experiences);
  } catch (error) {
    return unknownErrorJson(error);
  }
}

export async function POST(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const payload = experienceSchema.parse(await request.json());
    const prisma = getPrisma();
    const experience = await prisma.experience.create({ data: payload });

    return successJson(experience, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}
