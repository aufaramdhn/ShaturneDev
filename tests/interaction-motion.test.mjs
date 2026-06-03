import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync("app/globals.css", "utf8");

test("hover motion uses a soft entry delay for panels and controls", () => {
  assert.match(css, /\.interactive-panel:hover\s*{[^}]*transition-delay:\s*70ms/s);
  assert.match(css, /\.hud-control:hover\s*{[^}]*transition-delay:\s*55ms/s);
});

test("project previews ease into hover instead of snapping", () => {
  assert.match(css, /\.project-preview\s*{[^}]*transform\s+860ms\s+cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/s);
  assert.match(css, /\.group:hover\s+\.project-preview\s*{[^}]*transition-delay:\s*80ms/s);
});

test("reduced motion keeps hover micro-transitions available", () => {
  assert.doesNotMatch(css, /transition-duration:\s*0\.001ms\s*!important/);
});
