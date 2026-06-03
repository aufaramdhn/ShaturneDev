import { ZodError } from "zod";

import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson, validationErrorJson } from "@/lib/api";
import { serviceSchema } from "@/lib/api-schemas";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const prisma = getPrisma();
    const services = await prisma.service.findMany({
      orderBy: [{ order: "asc" }, { title: "asc" }],
    });

    return successJson(services);
  } catch (error) {
    return unknownErrorJson(error);
  }
}

export async function POST(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const payload = serviceSchema.parse(await request.json());
    const prisma = getPrisma();
    const service = await prisma.service.create({ data: payload });

    return successJson(service, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}
