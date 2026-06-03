import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import {
  messageJson,
  successJson,
  unknownErrorJson,
  validationErrorJson,
} from "@/lib/api";
import { updateServiceSchema } from "@/lib/api-schemas";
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
    const payload = updateServiceSchema.parse(await request.json());
    const prisma = getPrisma();
    const service = await prisma.service.update({
      where: { id },
      data: payload,
    });

    return successJson(service);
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
    await prisma.service.delete({ where: { id } });

    return messageJson("Service deleted successfully.");
  } catch (error) {
    return unknownErrorJson(error);
  }
}
