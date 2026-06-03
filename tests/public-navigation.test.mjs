import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const navigationConfig = readFileSync("config/navigation.config.ts", "utf8");
const siteNav = readFileSync("components/layout/site-nav.tsx", "utf8");
const heroSection = readFileSync("components/sections/hero-section.tsx", "utf8");
const loginForm = readFileSync("components/auth/login-form.tsx", "utf8");

test("public nav points to standalone pages", () => {
  assert.match(navigationConfig, /label:\s*"Home",\s*href:\s*"\/"/);

  for (const route of ["/mission", "/projects", "/services", "/journey", "/contact"]) {
    assert.match(
      navigationConfig,
      new RegExp(`href:\\s*"${route}"`),
      `Expected public nav route ${route}`,
    );
  }

  assert.doesNotMatch(navigationConfig, /href:\s*"#/);
});

test("public chrome does not expose admin-only entry points", () => {
  assert.doesNotMatch(siteNav, /href="\/login"|LogIn|Login/);
  assert.doesNotMatch(heroSection, /href="\/dashboard"|Terminal|Open Dashboard/);
  assert.match(heroSection, /href="\/projects"/);
});

test("public hero and login avoid operational hints", () => {
  assert.doesNotMatch(heroSection, /Systems online|Status optimal|signal-pill/);
  assert.doesNotMatch(loginForm, /admin@shaturnedev\.local|database connection/);
  assert.match(loginForm, /placeholder="Email address"/);
});

test("mobile menu panel is outside clipped nav frame", () => {
  assert.match(siteNav, /site-nav-shell/);
  assert.doesNotMatch(siteNav, /<nav className="hud-frame/);
  assert.match(siteNav, /mobile-nav-panel/);
  assert.match(siteNav, /fixed inset-x-4/);
});
