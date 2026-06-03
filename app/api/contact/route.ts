import { ZodError } from "zod";

import {
  errorJson,
  messageJson,
  unknownErrorJson,
  validationErrorJson,
} from "@/lib/api";
import { contactSchema } from "@/lib/api-schemas";
import { sendContactEmails } from "@/lib/contact-email";
import {
  CONTACT_RATE_LIMITS,
  getContactRateLimitStatus,
  normalizeContactRateLimitKey,
} from "@/lib/contact-rate-limit";
import { env } from "@/lib/env";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIp = forwardedFor?.split(",")[0]?.trim();

  return (
    forwardedIp ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    null
  );
}

function tooManyRequestsJson(retryAfterSeconds: number) {
  return errorJson(
    {
      message:
        "Transmission limit reached. Please wait before sending another message.",
    },
    {
      headers: {
        "Retry-After": String(retryAfterSeconds),
      },
      status: 429,
    },
  );
}

export async function POST(request: Request) {
  try {
    const parsedPayload = contactSchema.parse(await request.json());
    const email = normalizeContactRateLimitKey(parsedPayload.email);
    const payload = {
      ...parsedPayload,
      email,
    };
    const ipAddress = getClientIp(request);
    const userAgent = request.headers.get("user-agent")?.slice(0, 500) ?? null;
    const now = new Date();
    const dailyWindowStart = new Date(now.getTime() - CONTACT_RATE_LIMITS.dailyMs);
    const prisma = getPrisma();
    const [emailMessages, ipMessages] = await Promise.all([
      prisma.contactMessage.findMany({
        select: {
          createdAt: true,
        },
        where: {
          createdAt: {
            gte: dailyWindowStart,
          },
          email,
        },
      }),
      ipAddress
        ? prisma.contactMessage.findMany({
            select: {
              createdAt: true,
            },
            where: {
              createdAt: {
                gte: dailyWindowStart,
              },
              ipAddress,
            },
          })
        : Promise.resolve([]),
    ]);
    const emailLimit = getContactRateLimitStatus(emailMessages, now);
    const ipLimit = getContactRateLimitStatus(ipMessages, now);
    const limit = emailLimit.allowed ? ipLimit : emailLimit;

    if (!limit.allowed) {
      return tooManyRequestsJson(limit.retryAfterSeconds);
    }

    await prisma.contactMessage.create({
      data: {
        ...payload,
        ipAddress,
        userAgent,
      },
    });
    const emailDelivery = await sendContactEmails(payload, {
      env: {
        CONTACT_TO_EMAIL: env.CONTACT_TO_EMAIL,
        EMAIL_FROM: env.EMAIL_FROM,
        NEXT_PUBLIC_SITE_URL: env.NEXT_PUBLIC_SITE_URL,
        RESEND_API_KEY: env.RESEND_API_KEY,
      },
    });

    if (emailDelivery.status === "failed") {
      console.warn("Contact email delivery failed.", emailDelivery.reason);
    }

    return messageJson("Message sent successfully.");
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorJson(error);
    }

    return unknownErrorJson(error);
  }
}
