import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import {
  messageJson,
  successJson,
  unknownErrorJson,
  validationErrorJson,
} from "@/lib/api";
import { updateExperienceSchema } from "@/lib/api-schemas";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const payload = updateExperienceSchema.parse(await request.json());
    const prisma = getPrisma();
    const experience = await prisma.experience.update({
      where: { id },
      data: payload,
    });

    return successJson(experience);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const prisma = getPrisma();
    await prisma.experience.delete({ where: { id } });

    return messageJson("Experience deleted successfully.");
  } catch (error) {
    return unknownErrorJson(error);
  }
}
