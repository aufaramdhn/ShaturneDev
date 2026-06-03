# Dashboard Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a static but polished ShaturneDev admin dashboard shell.

**Architecture:** Use App Router pages for `/login` and `/dashboard/*`. Keep reusable admin UI in `components/dashboard` and static placeholder data in `lib/dashboard-data.ts`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, lucide-react.

---

### Task 1: Dashboard Data And Primitives

**Files:**
- Create: `lib/dashboard-data.ts`
- Create: `components/dashboard/dashboard-panel.tsx`
- Create: `components/dashboard/stat-card.tsx`
- Create: `components/dashboard/content-table.tsx`

- [ ] Add static stats, projects, skills, services, experiences, and messages.
- [ ] Add reusable panel, stat card, and table primitives.

### Task 2: Dashboard Shell

**Files:**
- Create: `components/dashboard/dashboard-sidebar.tsx`
- Create: `components/dashboard/dashboard-topbar.tsx`
- Create: `components/dashboard/dashboard-shell.tsx`
- Create: `app/dashboard/layout.tsx`

- [ ] Add sidebar route links and logout placeholder.
- [ ] Add responsive shell layout.
- [ ] Add topbar with page title and profile chip.

### Task 3: Pages

**Files:**
- Create: `app/login/page.tsx`
- Create: `app/dashboard/page.tsx`
- Create: `app/dashboard/projects/page.tsx`
- Create: `app/dashboard/skills/page.tsx`
- Create: `app/dashboard/services/page.tsx`
- Create: `app/dashboard/experiences/page.tsx`
- Create: `app/dashboard/messages/page.tsx`
- Create: `app/dashboard/settings/page.tsx`

- [ ] Add login UI.
- [ ] Add overview dashboard.
- [ ] Add static list/placeholder pages for each dashboard route.

### Task 4: Verify

**Files:**
- No source changes expected.

- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Browser-check `/login`, `/dashboard`, and `/dashboard/projects`.
