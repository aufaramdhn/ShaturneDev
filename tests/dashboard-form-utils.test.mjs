import assert from "node:assert/strict";
import test from "node:test";

import {
  formatProjectStatus,
  matchesDashboardQuery,
  splitTechStackInput,
} from "../lib/dashboard-form-utils.ts";

test("splitTechStackInput trims items and removes blanks", () => {
  assert.deepEqual(splitTechStackInput("Next.js, TypeScript,, Prisma "), [
    "Next.js",
    "TypeScript",
    "Prisma",
  ]);
});

test("formatProjectStatus returns readable lowercase status", () => {
  assert.equal(formatProjectStatus("PUBLISHED"), "Published");
  assert.equal(formatProjectStatus("DRAFT"), "Draft");
  assert.equal(formatProjectStatus("ARCHIVED"), "Archived");
});

test("matchesDashboardQuery searches across record values", () => {
  assert.equal(
    matchesDashboardQuery(
      { category: "Frontend", name: "React Three Fiber" },
      "three",
    ),
    true,
  );
  assert.equal(
    matchesDashboardQuery({ category: "Backend", name: "Prisma" }, "three"),
    false,
  );
});
