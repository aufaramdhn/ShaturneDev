import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson } from "@/lib/api";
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
    const prisma = getPrisma();
    const message = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: true },
    });

    return successJson(message);
  } catch (error) {
    return unknownErrorJson(error);
  }
}
