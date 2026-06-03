import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const dashboardShell = readFileSync("components/dashboard/dashboard-shell.tsx", "utf8");
const dashboardSidebar = readFileSync("components/dashboard/dashboard-sidebar.tsx", "utf8");
const dashboardTopbar = readFileSync("components/dashboard/dashboard-topbar.tsx", "utf8");
const contentTable = readFileSync("components/dashboard/content-table.tsx", "utf8");

test("dashboard layout exposes mobile-first structure markers", () => {
  assert.match(dashboardShell, /dashboard-mobile-shell/);
  assert.match(dashboardSidebar, /dashboard-mobile-nav/);
  assert.match(dashboardTopbar, /dashboard-mobile-topbar/);
  assert.match(contentTable, /dashboard-card-list/);
  assert.match(contentTable, /md:hidden/);
  assert.match(contentTable, /hidden md:block/);
});

test("route-level skeletons exist for every public and dashboard surface", () => {
  for (const file of [
    "app/loading.tsx",
    "app/login/loading.tsx",
    "app/mission/loading.tsx",
    "app/projects/loading.tsx",
    "app/services/loading.tsx",
    "app/journey/loading.tsx",
    "app/contact/loading.tsx",
    "app/dashboard/loading.tsx",
  ]) {
    assert.equal(existsSync(file), true, `${file} should exist`);
  }
});

test("route-level skeletons use page-specific skeleton components", () => {
  const routeSkeletons = {
    "app/loading.tsx": "HomePageSkeleton",
    "app/login/loading.tsx": "LoginPageSkeleton",
    "app/mission/loading.tsx": "MissionPageSkeleton",
    "app/projects/loading.tsx": "ProjectsPageSkeleton",
    "app/services/loading.tsx": "ServicesPageSkeleton",
    "app/journey/loading.tsx": "JourneyPageSkeleton",
    "app/contact/loading.tsx": "ContactPageSkeleton",
    "app/dashboard/loading.tsx": "DashboardPageSkeleton",
  };

  for (const [file, componentName] of Object.entries(routeSkeletons)) {
    assert.match(readFileSync(file, "utf8"), new RegExp(componentName));
  }
});

test("shared skeleton primitives include varied public and dashboard layouts", () => {
  const skeletons = readFileSync("components/shared/page-skeletons.tsx", "utf8");

  for (const exportName of [
    "HomePageSkeleton",
    "LoginPageSkeleton",
    "MissionPageSkeleton",
    "ProjectsPageSkeleton",
    "ServicesPageSkeleton",
    "JourneyPageSkeleton",
    "ContactPageSkeleton",
    "DashboardPageSkeleton",
  ]) {
    assert.match(skeletons, new RegExp(`export function ${exportName}`));
  }
});
