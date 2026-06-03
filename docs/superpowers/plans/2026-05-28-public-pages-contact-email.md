# Public Pages And Contact Email Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the public navbar into real pages, remove public login/dashboard entry points, and upgrade contact into a two-way email flow with anti-spam limits.

**Architecture:** Keep the landing page as the cinematic home. Add page routes for each public nav item using existing section components. Keep `/login` and `/dashboard` available but hidden from public navigation. Extend `POST /api/contact` with pure rate-limit/email helpers, Prisma persistence, and optional Resend delivery.

**Tech Stack:** Next.js 16 App Router, React 19, Prisma 7, PostgreSQL, Resend Email API via server-side `fetch`, Node test runner.

---

### Task 1: Public Navigation Pages

**Files:**
- Modify: `config/navigation.config.ts`
- Modify: `components/layout/site-nav.tsx`
- Modify: `components/sections/hero-section.tsx`
- Modify: `components/sections/projects-section.tsx`
- Modify: `app/projects/page.tsx`
- Create: `app/mission/page.tsx`
- Create: `app/services/page.tsx`
- Create: `app/journey/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `tests/public-navigation.test.mjs`

- [x] **Step 1: Write failing tests**

Add static tests proving public nav items use page routes and the public UI no longer exposes login/dashboard calls to action.

- [x] **Step 2: Implement public route navigation**

Move `publicNavItems` to `/mission`, `/projects`, `/services`, `/journey`, and `/contact`. Use pathname-based active nav state.

- [x] **Step 3: Remove public auth CTAs**

Remove the navbar Login button and hero Dashboard button while preserving protected routes.

### Task 2: Contact Rate Limit

**Files:**
- Create: `lib/contact-rate-limit.ts`
- Create: `tests/contact-rate-limit.test.mjs`
- Modify: `prisma/schema.prisma`
- Modify: `docs/04-database-schema.md`

- [x] **Step 1: Write failing tests**

Add pure tests for 3 messages per 15 minutes and 10 messages per day per IP/email identity.

- [x] **Step 2: Add database fields**

Add optional `ipAddress` and `userAgent` to `ContactMessage` so spam checks can use request metadata.

- [x] **Step 3: Enforce rate limit**

Query recent messages in `POST /api/contact`, return HTTP 429 with `Retry-After` when the limit is exceeded.

### Task 3: Two-Way Contact Email

**Files:**
- Create: `lib/contact-email.ts`
- Create: `tests/contact-email.test.mjs`
- Modify: `lib/env.ts`
- Modify: `app/api/contact/route.ts`
- Modify: `docs/05-api-spec.md`

- [x] **Step 1: Write failing tests**

Add tests for sanitized custom HTML templates, admin notification `reply_to`, visitor auto-reply, and skipped delivery when env is missing.

- [x] **Step 2: Build email helper**

Create custom HTML admin and visitor emails, then send with Resend if `RESEND_API_KEY`, `EMAIL_FROM`, and `CONTACT_TO_EMAIL` are configured.

- [x] **Step 3: Integrate contact endpoint**

Save message first, send admin notification and auto-reply after persistence, and keep a clear success response even when email env is intentionally absent.

### Task 4: Verification And Progress Log

**Files:**
- Modify: `docs/progress-checklist.md`

- [x] **Step 1: Generate Prisma client**

Run: `rtk npm run db:generate`

- [x] **Step 2: Run automated verification**

Run:
- `rtk npm test`
- `rtk npm run lint`
- `rtk npm run build`

- [x] **Step 3: Browser QA**

Open `http://localhost:3000/`, verify the public nav routes, confirm Login/Open Dashboard are gone, and submit/inspect contact UI state where possible.

- [x] **Step 4: Update progress checklist**

Add Phase 13 task status and a dated Work Log entry.
