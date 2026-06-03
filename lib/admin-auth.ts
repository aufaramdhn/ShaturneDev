import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { errorJson } from "@/lib/api";

export async function assertAdminRequest(_request?: Request) {
  void _request;

  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return errorJson(
      {
        message: "Unauthorized admin request.",
      },
      { status: 401 },
    );
  }

  return null;
}
