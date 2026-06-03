import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson, validationErrorJson } from "@/lib/api";
import { projectSchema } from "@/lib/api-schemas";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const prisma = getPrisma();
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });

    return successJson(projects);
  } catch (error) {
    return unknownErrorJson(error);
  }
}

export async function POST(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const payload = projectSchema.parse(await request.json());
    const prisma = getPrisma();
    const project = await prisma.project.create({
      data: payload,
    });

    return successJson(project, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}
