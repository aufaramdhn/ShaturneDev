# Dashboard Shell Design

## Goal

Create the first ShaturneDev admin dashboard shell so the `/login` and `/dashboard` experience exists before wiring Auth.js, Prisma, and CRUD APIs.

## Source Of Truth

- `docs/06-dashboard-spec.md`
- `docs/02-requirements.md`
- `docs/03-technical-spec.md`
- `docs/09-content-copywriting.md`

## Scope

This phase is UI shell only:

- `/login`
- `/dashboard`
- `/dashboard/projects`
- `/dashboard/skills`
- `/dashboard/services`
- `/dashboard/experiences`
- `/dashboard/messages`
- `/dashboard/settings`

The pages use static data and disabled/non-submitting controls. Authentication, route protection, API calls, Prisma, CRUD mutations, upload, and real contact messages are intentionally deferred to the next backend phase.

## Design

The dashboard keeps the dark futuristic ShaturneDev identity but becomes more operational and scan-friendly than the landing page. It uses a sidebar, topbar, statistic cards, dense tables, compact action buttons, and clear status badges.

## Components

- `components/dashboard/dashboard-shell.tsx`
- `components/dashboard/dashboard-sidebar.tsx`
- `components/dashboard/dashboard-topbar.tsx`
- `components/dashboard/stat-card.tsx`
- `components/dashboard/dashboard-panel.tsx`
- `components/dashboard/content-table.tsx`

## Verification

Run `npm run lint`, `npm run build`, then browser-check `/login`, `/dashboard`, and at least one nested dashboard route at desktop/mobile widths.
