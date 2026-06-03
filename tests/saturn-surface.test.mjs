import assert from "node:assert/strict";
import test from "node:test";

import { createSaturnSurfaceData } from "../lib/saturn-surface.ts";

test("createSaturnSurfaceData creates RGBA pixels for every texture sample", () => {
  const pixels = createSaturnSurfaceData(8, 4);

  assert.equal(pixels.length, 8 * 4 * 4);
  assert.equal(pixels[3], 255);
});

test("createSaturnSurfaceData is deterministic for stable hero rendering", () => {
  assert.deepEqual(
    createSaturnSurfaceData(16, 8),
    createSaturnSurfaceData(16, 8),
  );
});

test("createSaturnSurfaceData produces latitude band variation", () => {
  const pixels = createSaturnSurfaceData(8, 8);
  const upperBand = Array.from(pixels.slice(4 * 8, 4 * 8 + 3));
  const lowerBand = Array.from(pixels.slice(4 * 8 * 6, 4 * 8 * 6 + 3));

  assert.notDeepEqual(upperBand, lowerBand);
});
