# Responsive Skeleton Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve production-safe login UI, fix the public mobile menu, make dashboard usable on mobile, and add page/component-specific skeletons.

**Architecture:** Keep the existing Next.js App Router route structure. Add reusable skeleton primitives, then wire route-level `loading.tsx` files to matching page skeletons. Fix public nav by removing the clipping container around the dropdown and improve dashboard responsiveness through shell/sidebar/table component changes.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, Node test runner, Browser QA.

---

### Task 1: Tests And Guardrails

**Files:**
- Modify: `tests/public-navigation.test.mjs`
- Create: `tests/responsive-skeleton.test.mjs`

- [x] **Step 1: Write failing tests**

Add static tests for hidden production login hints, no hero system pill, visible mobile menu panel structure, dashboard mobile shell classes, and route-specific skeleton files.

- [x] **Step 2: Verify RED**

Run:
- `rtk node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/public-navigation.test.mjs tests/responsive-skeleton.test.mjs`

Expected: fail because the implementation has not been updated yet.

### Task 2: Public Login, Hero, And Nav

**Files:**
- Modify: `components/auth/login-form.tsx`
- Modify: `components/sections/hero-section.tsx`
- Modify: `components/layout/site-nav.tsx`
- Modify: `app/globals.css`

- [x] **Step 1: Remove public login hints**

Use generic login placeholders and a neutral error message that does not expose database details.

- [x] **Step 2: Remove hero system pill**

Delete the `Systems online // Status optimal` pill from the hero.

- [x] **Step 3: Fix mobile menu visibility**

Remove `hud-frame` clipping from the nav shell, add a non-clipping `site-nav-shell`, and make the mobile menu panel fixed/full-width with touch-friendly links.

### Task 3: Skeleton System

**Files:**
- Create: `components/shared/page-skeletons.tsx`
- Modify: `app/loading.tsx`
- Modify: `app/projects/loading.tsx`
- Modify: `app/dashboard/loading.tsx`
- Create: `app/login/loading.tsx`
- Create: `app/mission/loading.tsx`
- Create: `app/services/loading.tsx`
- Create: `app/journey/loading.tsx`
- Create: `app/contact/loading.tsx`

- [x] **Step 1: Create reusable skeleton primitives**

Add `SkeletonBlock`, `PublicPageSkeleton`, `HomePageSkeleton`, `ProjectsPageSkeleton`, `ContactPageSkeleton`, and `DashboardPageSkeleton`.

- [x] **Step 2: Wire route-specific loading files**

Each route loading file should render a skeleton that resembles its target page, not the generic `SystemState`.

### Task 4: Dashboard Mobile Pass

**Files:**
- Modify: `components/dashboard/dashboard-shell.tsx`
- Modify: `components/dashboard/dashboard-sidebar.tsx`
- Modify: `components/dashboard/dashboard-topbar.tsx`
- Modify: `components/dashboard/content-table.tsx`
- Modify: `components/dashboard/dashboard-panel.tsx`
- Modify: `components/dashboard/stat-card.tsx`
- Modify: `components/auth/logout-button.tsx`

- [x] **Step 1: Make dashboard shell mobile-first**

Use a single-column mobile layout with sticky top nav and desktop sidebar grid only at `lg`.

- [x] **Step 2: Make tables readable on mobile**

Render stacked cards below `md` and keep the full table for `md+`.

- [x] **Step 3: Make actions touch-friendly**

Expose logout on mobile and prevent topbar/buttons from overflowing.

### Task 5: Verification And Docs

**Files:**
- Modify: `docs/progress-checklist.md`

- [x] **Step 1: Run automated checks**

Run:
- `rtk npm test`
- `rtk npm run lint`
- `rtk npm run build`

- [x] **Step 2: Browser QA**

Verify mobile public nav menu opens, dashboard mobile has no horizontal overflow, `/login` does not expose admin placeholder, and skeleton routes render distinct loading structures.

- [x] **Step 3: Update progress checklist**

Add Phase 14 tasks and work log entries.
