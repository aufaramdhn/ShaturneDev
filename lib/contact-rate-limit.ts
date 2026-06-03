export const CONTACT_RATE_LIMITS = {
  dailyMax: 10,
  dailyMs: 24 * 60 * 60 * 1000,
  windowMax: 3,
  windowMs: 15 * 60 * 1000,
} as const;

type ContactRateLimitRecord = {
  createdAt: Date;
};

type ContactRateLimitReason = "daily" | "window";

export type ContactRateLimitStatus = {
  allowed: boolean;
  reason: ContactRateLimitReason | null;
  remainingDaily: number;
  remainingWindow: number;
  retryAfterSeconds: number;
};

function secondsUntilReset(records: ContactRateLimitRecord[], now: Date, ms: number) {
  const oldest = records.reduce<Date | null>((current, record) => {
    if (!current || record.createdAt < current) {
      return record.createdAt;
    }

    return current;
  }, null);

  if (!oldest) {
    return 0;
  }

  const resetAt = oldest.getTime() + ms;
  return Math.max(1, Math.ceil((resetAt - now.getTime()) / 1000));
}

export function normalizeContactRateLimitKey(value: string | null | undefined) {
  const normalized = value?.trim().toLowerCase() ?? "";
  return normalized || "unknown";
}

export function getContactRateLimitStatus(
  records: ContactRateLimitRecord[],
  now = new Date(),
  limits = CONTACT_RATE_LIMITS,
): ContactRateLimitStatus {
  const nowMs = now.getTime();
  const windowStart = nowMs - limits.windowMs;
  const dailyStart = nowMs - limits.dailyMs;
  const windowRecords = records.filter(
    (record) => record.createdAt.getTime() >= windowStart,
  );
  const dailyRecords = records.filter(
    (record) => record.createdAt.getTime() >= dailyStart,
  );
  const remainingWindow = Math.max(0, limits.windowMax - windowRecords.length);
  const remainingDaily = Math.max(0, limits.dailyMax - dailyRecords.length);

  if (windowRecords.length >= limits.windowMax) {
    return {
      allowed: false,
      reason: "window",
      remainingDaily,
      remainingWindow: 0,
      retryAfterSeconds: secondsUntilReset(windowRecords, now, limits.windowMs),
    };
  }

  if (dailyRecords.length >= limits.dailyMax) {
    return {
      allowed: false,
      reason: "daily",
      remainingDaily: 0,
      remainingWindow,
      retryAfterSeconds: secondsUntilReset(dailyRecords, now, limits.dailyMs),
    };
  }

  return {
    allowed: true,
    reason: null,
    remainingDaily,
    remainingWindow,
    retryAfterSeconds: 0,
  };
}
