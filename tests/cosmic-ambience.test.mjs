import assert from "node:assert/strict";
import test from "node:test";

import { createSignalLayers, createStarMap } from "../lib/cosmic-ambience.ts";

test("createStarMap returns the requested number of positioned star points", () => {
  const stars = createStarMap(14, 7);

  assert.equal(stars.length, 14);
  assert.ok(stars.every((star) => star.x >= 0 && star.x <= 100));
  assert.ok(stars.every((star) => star.y >= 0 && star.y <= 100));
});

test("createStarMap is deterministic for stable server and client markup", () => {
  assert.deepEqual(createStarMap(24, 11), createStarMap(24, 11));
});

test("createStarMap spreads stars across different depths and timings", () => {
  const stars = createStarMap(30, 13);

  assert.ok(new Set(stars.map((star) => star.size)).size > 1);
  assert.ok(new Set(stars.map((star) => star.duration)).size > 1);
});

test("createStarMap adds subtle deterministic drift and twinkle metadata", () => {
  const stars = createStarMap(28, 19);

  assert.deepEqual(createStarMap(28, 19), stars);
  assert.ok(stars.every((star) => Math.abs(star.driftX) <= 1.6));
  assert.ok(stars.every((star) => Math.abs(star.driftY) <= 1.6));
  assert.ok(stars.every((star) => star.twinkleScale >= 0.82 && star.twinkleScale <= 1.32));
  assert.ok(new Set(stars.map((star) => star.driftX)).size > 1);
});

test("createSignalLayers increases luminous detail by intensity profile", () => {
  const ambient = createSignalLayers("ambient");
  const feature = createSignalLayers("feature");
  const hero = createSignalLayers("hero");

  assert.deepEqual(ambient, ["violet", "cyan", "halo", "secondary"]);
  assert.deepEqual(feature.slice(0, ambient.length), ambient);
  assert.deepEqual(hero.slice(0, feature.length), feature);
  assert.equal(feature.at(-1), "core");
  assert.equal(hero.at(-1), "bloom");
});
