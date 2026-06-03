# R3F Saturn Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a real React Three Fiber Saturn scene to the ShaturneDev hero.

**Architecture:** Keep the hero section server-rendered and content-focused. Add a focused Client Component for WebGL rendering and mount it inside the existing stage wrapper with CSS fallback preserved.

**Tech Stack:** Next.js App Router, React, TypeScript, Three.js, React Three Fiber, Tailwind CSS.

---

### Task 1: Create R3F Scene

**Files:**
- Create: `components/three/saturn-scene.tsx`

- [ ] Add a Client Component using `Canvas`.
- [ ] Build `SaturnSystem` from sphere, ring, and torus geometries.
- [ ] Build `StarField` from generated `BufferGeometry`.
- [ ] Add reduced-motion handling.
- [ ] Add camera, lights, and transparent canvas background.

### Task 2: Integrate Stage

**Files:**
- Modify: `components/three/saturn-stage.tsx`
- Modify: `components/sections/hero-section.tsx`

- [ ] Render `SaturnScene` inside the existing stage.
- [ ] Lower opacity of CSS fallback Saturn layer.
- [ ] Keep all hero copy and CTA unchanged.
- [ ] Replace the non-ASCII active keyword marker with ASCII text.

### Task 3: Verify

**Files:**
- No source changes expected.

- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Open the local page and capture desktop/mobile screenshots.
- [ ] Check that WebGL canvas has visible non-background pixels and no horizontal overflow.
