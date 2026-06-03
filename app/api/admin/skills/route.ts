import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson, validationErrorJson } from "@/lib/api";
import { skillSchema } from "@/lib/api-schemas";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const prisma = getPrisma();
    const skills = await prisma.skill.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
    });

    return successJson(skills);
  } catch (error) {
    return unknownErrorJson(error);
  }
}

export async function POST(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const payload = skillSchema.parse(await request.json());
    const prisma = getPrisma();
    const skill = await prisma.skill.create({ data: payload });

    return successJson(skill, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}
