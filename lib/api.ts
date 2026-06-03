import { ZodError } from "zod";

type ApiErrorPayload = {
  message: string;
  errors?: Record<string, string>;
};

export function successJson<T>(data: T, init?: ResponseInit) {
  return Response.json({ success: true, data }, init);
}

export function messageJson(message: string, init?: ResponseInit) {
  return Response.json({ success: true, message }, init);
}

export function errorJson(
  { message, errors }: ApiErrorPayload,
  init: ResponseInit = { status: 400 },
) {
  return Response.json({ success: false, message, errors }, init);
}

export function validationErrorJson(error: ZodError) {
  const errors = Object.fromEntries(
    error.issues.map((issue) => [issue.path.join("."), issue.message]),
  );

  return errorJson(
    {
      message: "Validation error.",
      errors,
    },
    { status: 422 },
  );
}

function getPrismaErrorPayload(error: unknown): ApiErrorPayload | null {
  if (!error || typeof error !== "object" || !("code" in error)) {
    return null;
  }

  const code = String((error as { code: unknown }).code);

  if (code === "P2002") {
    return {
      message: "A record with this unique value already exists.",
    };
  }

  if (code === "P2025") {
    return {
      message: "Requested record was not found.",
    };
  }

  return null;
}

export function unknownErrorJson(error: unknown) {
  const prismaError = getPrismaErrorPayload(error);

  if (prismaError) {
    return errorJson(prismaError, {
      status: prismaError.message.includes("not found") ? 404 : 409,
    });
  }

  console.error(error);

  return errorJson(
    {
      message: "Unexpected server error.",
    },
    { status: 500 },
  );
}
