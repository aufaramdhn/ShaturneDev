import assert from "node:assert/strict";
import test from "node:test";

import {
  CONTACT_RATE_LIMITS,
  getContactRateLimitStatus,
  normalizeContactRateLimitKey,
} from "../lib/contact-rate-limit.ts";

const now = new Date("2026-05-28T12:00:00.000Z");
const minute = 60 * 1000;
const hour = 60 * minute;

function record(ageMs) {
  return {
    createdAt: new Date(now.getTime() - ageMs),
  };
}

test("contact rate limit blocks the fourth message in the short window", () => {
  const status = getContactRateLimitStatus(
    [record(minute), record(2 * minute), record(3 * minute)],
    now,
  );

  assert.equal(status.allowed, false);
  assert.equal(status.reason, "window");
  assert.equal(status.remainingWindow, 0);
  assert.ok(status.retryAfterSeconds > 0);
  assert.ok(status.retryAfterSeconds <= CONTACT_RATE_LIMITS.windowMs / 1000);
});

test("contact rate limit blocks the eleventh message in a day", () => {
  const status = getContactRateLimitStatus(
    Array.from({ length: 10 }, (_, index) => record((index + 1) * hour)),
    now,
  );

  assert.equal(status.allowed, false);
  assert.equal(status.reason, "daily");
  assert.equal(status.remainingDaily, 0);
  assert.ok(status.retryAfterSeconds > CONTACT_RATE_LIMITS.windowMs / 1000);
});

test("contact rate limit reports remaining capacity when allowed", () => {
  const status = getContactRateLimitStatus(
    [record(minute), record(10 * minute), record(2 * hour)],
    now,
  );

  assert.equal(status.allowed, true);
  assert.equal(status.reason, null);
  assert.equal(status.remainingWindow, 1);
  assert.equal(status.remainingDaily, 7);
  assert.equal(status.retryAfterSeconds, 0);
});

test("contact rate limit keys are normalized before lookup", () => {
  assert.equal(
    normalizeContactRateLimitKey("  Visitor@Example.COM  "),
    "visitor@example.com",
  );
});
