import { assertAdminRequest } from "@/lib/admin-auth";
import { successJson, unknownErrorJson } from "@/lib/api";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authError = await assertAdminRequest(request);
  if (authError) return authError;

  try {
    const prisma = getPrisma();
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });

    return successJson(messages);
  } catch (error) {
    return unknownErrorJson(error);
  }
}
