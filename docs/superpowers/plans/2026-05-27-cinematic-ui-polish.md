# Cinematic UI Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the public landing page into a cinematic, interactive space portfolio experience centered on a materially richer Saturn hero.

**Architecture:** Keep the existing section/component structure and enhance only shared public primitives and Three.js scene units. Generate deterministic Saturn texture data in a pure helper for testability, feed it into React Three Fiber materials, and use CSS-based progressive reveal/interaction treatments plus a small client-controlled navigation panel.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, Three.js, React Three Fiber, Node test runner.

---

### Task 1: Deterministic Saturn Surface Data

**Files:**
- Create: `lib/saturn-surface.ts`
- Create: `tests/saturn-surface.test.mjs`
- Modify: `components/three/saturn-planet.tsx`

- [x] **Step 1: Write the failing texture-data test**

Create tests asserting that `createSaturnSurfaceData(8, 4)` returns RGBA data of length `128`, is deterministic between calls, and provides visible variation across latitude samples.

- [x] **Step 2: Run the test to verify RED**

Run: `rtk node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/saturn-surface.test.mjs`

Expected: FAIL because `lib/saturn-surface.ts` does not exist.

- [x] **Step 3: Implement surface data and use it in the planet material**

Implement a deterministic seeded-noise color generator returning `Uint8Array`, then create a `THREE.DataTexture` in `SaturnPlanet`. Use a physical material with subtle emissive response plus transparent atmosphere/rim meshes so surface bands read as dimensional.

- [x] **Step 4: Run texture test to verify GREEN**

Run: `rtk node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/saturn-surface.test.mjs`

Expected: PASS.

### Task 2: Cinematic Scene And Ring Layers

**Files:**
- Modify: `components/three/saturn-ring.tsx`
- Modify: `components/three/saturn-scene.tsx`
- Modify: `components/three/saturn-stage.tsx`
- Modify: `components/three/camera-rig.tsx`

- [x] **Step 1: Replace flat ring emphasis with layered ring materials**

Use restrained smoke/cyan/violet ring bands, lower opaque disk coverage, and preserve gentle independent motion.

- [x] **Step 2: Rebalance lighting and composition**

Set lower ambient lighting, controlled cyan/violet key lights, and rig framing that makes the textured globe and rim glow legible behind hero text.

- [x] **Step 3: Refine background atmosphere**

Add subtle horizon/glow/orbit visual layers in the stage while avoiding decorative clutter and keeping the hero copy readable.

### Task 3: Public Interaction System

**Files:**
- Modify: `app/globals.css`
- Modify: `components/shared/glass-panel.tsx`
- Modify: `components/shared/hud-button.tsx`
- Modify: `components/layout/site-nav.tsx`
- Modify: `components/sections/hero-section.tsx`
- Modify: `components/sections/mission-section.tsx`
- Modify: `components/sections/skills-section.tsx`
- Modify: `components/sections/projects-section.tsx`
- Modify: `components/sections/services-section.tsx`
- Modify: `components/sections/journey-section.tsx`
- Modify: `components/sections/contact-section.tsx`

- [x] **Step 1: Add reusable visual interaction classes**

Add panel shine/border transitions, control press/focus states, nav link indicators, form focus glow, and CSS view-entry reveal utilities guarded for reduced motion.

- [x] **Step 2: Apply interactions throughout public sections**

Attach reveal and interactive panel classes consistently while keeping text legible and layout stable.

- [x] **Step 3: Implement functional nav panel**

Make `SiteNav` client-interactive with an accessible menu toggle, dismiss control, and working public link list for small screens and utility access.

### Task 4: QA And Progress Tracking

**Files:**
- Modify: `docs/progress-checklist.md`

- [x] **Step 1: Run automated verification**

Run:
- `rtk npm test`
- `rtk npm run lint`
- `rtk npm run build`

Expected: all commands exit `0`.

- [ ] **Step 2: Verify visually in browser**

Open `http://localhost:3000/`, capture desktop and mobile screenshots, check menu interaction, confirm Saturn canvas is nonblank, and compare timed frames for ambient motion.

- [x] **Step 3: Record completed polish work**

Add a dated checklist entry only for verified UI and Three.js polish items.

### Task 5: Layered Luminous Signal Refinement

**Files:**
- Modify: `lib/cosmic-ambience.ts`
- Modify: `tests/cosmic-ambience.test.mjs`
- Modify: `components/shared/cosmic-ambience.tsx`
- Modify: `components/three/saturn-stage.tsx`
- Modify: `app/globals.css`
- Modify: `docs/progress-checklist.md`

- [x] **Step 1: Write the failing intensity-profile test**

Add a test asserting that `createSignalLayers("ambient")`, `createSignalLayers("feature")`, and `createSignalLayers("hero")` return progressively stronger layer sets while preserving deterministic layer identities.

- [x] **Step 2: Run the targeted test to verify RED**

Run: `rtk node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/cosmic-ambience.test.mjs`

Expected: FAIL because `createSignalLayers` is not exported yet.

- [x] **Step 3: Implement controlled signal profiles and luminous hero arcs**

Create the three signal intensity profiles, render signal layers by profile, apply `hero` to the Saturn stage and `feature` to project/receiver visuals, and introduce CSS horizon/core/bloom layers with stronger but restrained glow.

- [ ] **Step 4: Run automated and browser verification**

Run:
- `rtk npm test`
- `rtk npm run lint`
- `rtk npm run build`

Open `http://localhost:3000/`, verify the hero and project section at desktop/mobile widths, confirm no horizontal overflow, and record completion in `docs/progress-checklist.md`.
