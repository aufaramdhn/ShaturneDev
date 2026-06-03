import { assertAdminRequest } from "@/lib/admin-auth";
import { messageJson, unknownErrorJson } from "@/lib/api";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const { id } = await params;
    const prisma = getPrisma();
    await prisma.contactMessage.delete({ where: { id } });

    return messageJson("Message deleted successfully.");
  } catch (error) {
    return unknownErrorJson(error);
  }
}
