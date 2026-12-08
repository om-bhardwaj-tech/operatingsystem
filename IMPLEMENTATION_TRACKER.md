# National EduOS — Implementation Tracker

Last updated: 2026-12-08. Honest status only: "Done" means verified by test/build, not "renders".

## Context / blockers
- The existing Flask backend (Haryana EduOS) was **not available** in this repo or session; this repo was empty.
  **Backend audit, reuse analysis and API verification are NOT done.** Everything below is frontend-only.
- Reference screenshot ZIP (565 captures) was not provided; only the text specification.
- Stack (approved by owner): React + TS + Vite + Tailwind + shadcn-style UI + Framer Motion + Recharts +
  Lucide + TanStack Table (v8) · Flask REST · PostgreSQL · Flutter · Redis/Celery · Docker · Nginx.
  Added (not in the list, required): `react-router-dom`, `class-variance-authority`, `clsx`, `tailwind-merge`,
  Radix `Slot` (shadcn base). Vitest + Testing Library for tests.

## Foundations
| Item | Status | Evidence |
|---|---|---|
| Vite + React 19 + TS strict project (`frontend/`) | Done | `npm run build` OK |
| Design tokens, light/dark/system, 4 palettes | Done | screenshots light/dark checked |
| UI primitives (Button, Card, Badge, Input, Skeleton) | Done | typecheck |
| DataTable (sort, client paging, empty state) | Done (client-side only) | typecheck; server-side paging **Pending** |
| Empty / error states (404→"not available yet", 403→denied) | Done | DashboardPage tests |
| API client (credentials, CSRF, Idempotency-Key, error envelope, 401 handler) | Done vs *proposed* contract | 5 tests |
| Auth context + payload validation | Done vs *proposed* contract | 2 tests |
| Central role registry (13 roles) | Done | – |
| Central menu registry + permission/module/role filtering + route guard | Done | 9 tests |
| App shell (sidebar, topbar, mobile drawer, skip link) | Done | screenshots desktop/mobile |
| Login page (validation, duplicate-submit guard, error msg) | Done (UI) | **not run against real backend** |
| Role dashboard renderer (cards/charts/tables from API) | Done (UI) | 3 tests; **backend `/dashboard` Pending** |
| Code-splitting (dashboard lazy) | Done | 323 kB main / 656 kB dashboard chunk |

## Not started (do not treat as working)
Every module page in the menu is `status: 'pending'` and shows an honest "Not available yet" page:
Institutions, State Reports, Students, Academics, Attendance, Examinations, Fees, Accounts, Staff & HR, Library,
Transport, Hostel, Communicate, Users, Roles & Permissions, Settings. Also pending: per-role menus beyond
the registry, import/export wizard, bulk actions, forms/modals library, MFA UI, notifications, sidebar
search/favourites, i18n (Hindi/English), Flutter integration, Docker/Nginx files, CI, e2e tests,
accessibility audit, FUTURE_LAUNCH_AFTER_CORE_COMPLETION (intentionally deferred).

## Known issues
- oxlint warnings: React-compiler advisories in `useApi`/`DataTable`, fast-refresh export warnings.
- `npm audit`: 0 vulnerabilities at install time.
- Mobile topbar is dense (theme controls + sign out).

## Next steps (in order)
1. Get the Flask backend → run Stage 0 audit, then reconcile `docs/api-contract.md` with real endpoints.
2. Wire first real module end-to-end (suggest Students list, server-side pagination + permissions + tenant tests).
3. Form kit + confirm dialog + import wizard.
