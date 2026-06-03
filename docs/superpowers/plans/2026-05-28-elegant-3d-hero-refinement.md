# Elegant 3D Hero Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the current cinematic polish into a calmer, more 3D, elegant hero experience with better whole-page interaction basics.

**Architecture:** Keep the current Next.js section structure. Move hero energy back into React Three Fiber, keep CSS for subtle atmosphere and micro-interactions, and add pure data helpers for deterministic star motion and companion planet placement.

**Tech Stack:** Next.js 16 App Router, React 19, Three.js, React Three Fiber, Tailwind CSS v4, Node test runner.

---

### Task 1: Star Motion And Companion Planet Profiles

**Files:**
- Modify: `lib/cosmic-ambience.ts`
- Create: `lib/hero-celestial.ts`
- Modify: `tests/cosmic-ambience.test.mjs`
- Create: `tests/hero-celestial.test.mjs`

- [x] **Step 1: Write failing tests**

Add tests for star drift metadata and deterministic companion planets placed in the right side of the hero.

- [x] **Step 2: Run targeted tests to verify RED**

Run: `rtk node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/cosmic-ambience.test.mjs tests/hero-celestial.test.mjs`

Expected: FAIL because new star drift fields and companion planet helper do not exist yet.

- [x] **Step 3: Implement helpers**

Add deterministic star drift/twinkle values and `createCompanionPlanets()` with upper-right and lower-right planet profile data.

### Task 2: Three.js Hero Scene Refinement

**Files:**
- Modify: `components/three/orbit-guide.tsx`
- Modify: `components/three/saturn-scene.tsx`
- Modify: `components/three/saturn-stage.tsx`
- Modify: `app/globals.css`

- [x] **Step 1: Move visual energy into Canvas**

Remove busy CSS orbit/wave overlays from hero, align orbit guides with Saturn ring tilt, and render small companion planets inside the Three.js scene.

- [x] **Step 2: Tune hero atmosphere**

Keep subtle starfield, depth glow, and HUD grid, but avoid foreground lines crossing hero copy.

### Task 3: Interaction, Active Nav, And Skeleton

**Files:**
- Modify: `components/layout/site-nav.tsx`
- Modify: `app/loading.tsx`
- Modify: `app/globals.css`

- [x] **Step 1: Add active nav state**

Track visible section hashes and apply `aria-current` plus an active visual class.

- [x] **Step 2: Add skeleton loading state**

Replace the generic loading card with a landing-style skeleton shell.

- [x] **Step 3: Smooth micro-interactions**

Refine hover duration, easing, delay, and panel/control feedback without increasing visual clutter.

### Task 4: Verification And Progress Log

**Files:**
- Modify: `docs/progress-checklist.md`

- [x] **Step 1: Run verification**

Run:
- `rtk npm test`
- `rtk npm run lint`
- `rtk npm run build`

- [x] **Step 2: Browser QA**

Open `http://localhost:3000/`, verify hero and projects, confirm active nav and no horizontal overflow, and capture screenshots where available.

- [x] **Step 3: Update progress checklist**

Add Phase 12 task status and a dated Work Log entry.
