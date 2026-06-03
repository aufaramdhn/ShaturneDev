# Cinematic Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the default Create Next App page with a cinematic ShaturneDev landing page aligned with the docs and reference.

**Architecture:** Keep `app/page.tsx` as a section composer. Create focused layout, section, shared, and visual components under `components`. Use static content for this phase, preserving clear boundaries for later Prisma/API integration.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, lucide-react.

---

### Task 1: App Shell And Theme

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] Update metadata to ShaturneDev.
- [ ] Switch fonts to `Space_Grotesk`, `Sora`, and `Space_Mono` using `next/font/google`.
- [ ] Add ShaturneDev CSS variables, base background, selection color, HUD utility classes, star fields, and reduced-motion handling.
- [ ] Run `npm run lint`.

### Task 2: Shared Content Primitives

**Files:**
- Create: `components/shared/section-heading.tsx`
- Create: `components/shared/glass-panel.tsx`
- Create: `components/shared/hud-button.tsx`

- [ ] Implement a compact section heading with index/eyebrow/title/description.
- [ ] Implement a reusable glass panel wrapper.
- [ ] Implement link/button styling for primary and secondary CTAs.
- [ ] Run `npm run lint`.

### Task 3: Layout Components

**Files:**
- Create: `components/layout/site-nav.tsx`
- Create: `components/layout/site-footer.tsx`

- [ ] Build top HUD navigation with logo, anchor links, Login, and Menu.
- [ ] Build footer with brand, section links, and system status copy.
- [ ] Run `npm run lint`.

### Task 4: Saturn Visual

**Files:**
- Create: `components/three/saturn-stage.tsx`

- [ ] Build a procedural Saturn stage with planet body, rings, stars, orbit lines, and subtle animation.
- [ ] Respect reduced motion.
- [ ] Keep the component dependency-free beyond React/CSS so it is stable before the R3F upgrade.
- [ ] Run `npm run lint`.

### Task 5: Landing Sections

**Files:**
- Create: `components/sections/hero-section.tsx`
- Create: `components/sections/mission-section.tsx`
- Create: `components/sections/skills-section.tsx`
- Create: `components/sections/projects-section.tsx`
- Create: `components/sections/services-section.tsx`
- Create: `components/sections/contact-section.tsx`
- Modify: `app/page.tsx`

- [ ] Compose the full homepage from section components.
- [ ] Use docs copy and static data for projects, skills, and services.
- [ ] Ensure section IDs match navigation anchors.
- [ ] Run `npm run lint`.

### Task 6: Production Verification

**Files:**
- No source changes expected.

- [ ] Run `npm run build`.
- [ ] Start the dev server.
- [ ] Open the local app in the browser.
- [ ] Verify desktop and mobile first viewport screenshots.
