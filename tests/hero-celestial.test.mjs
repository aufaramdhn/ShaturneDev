import assert from "node:assert/strict";
import test from "node:test";

import { createCompanionPlanets } from "../lib/hero-celestial.ts";

test("createCompanionPlanets returns deterministic right-side hero planets", () => {
  const planets = createCompanionPlanets();

  assert.deepEqual(createCompanionPlanets(), planets);
  assert.equal(planets.length, 2);
  assert.deepEqual(planets.map((planet) => planet.key), ["upper-right", "lower-right"]);
  assert.ok(planets.every((planet) => planet.position[0] > 0));
  assert.ok(planets.find((planet) => planet.key === "upper-right").position[1] > 0);
  assert.ok(planets.find((planet) => planet.key === "lower-right").position[1] < 0);
  assert.ok(planets.every((planet) => planet.scale > 0 && planet.scale < 0.4));
});
