# Migration & integration plan (draft, needs backend audit)

1. **No change to Flask.** React is a separate SPA (`frontend/`), built to static files and served by Nginx;
   `/api/*` proxied to Flask (Gunicorn). Same origin → no CORS, SameSite cookies keep working.
2. **Strangler approach.** Existing Jinja pages keep working. Modules move to React one at a time behind menu
   `status: 'live'`; old routes stay until the React version is verified and the owner approves removal.
3. **API first.** For each module: add/confirm `/api/v1/...` endpoints (validation, tenant+branch scoping,
   permission check, audit log, tests) → then build the React page. Reuse existing service/business logic.
4. **Auth.** Reuse Flask's session/JWT; frontend expects cookie session + CSRF double-submit (see api-contract).
   If the backend is JWT-bearer only, change `src/api/client.ts` in one place.
5. **Approval gates.** No deletion/rewrite of existing modules, no schema change, no Next.js move without approval.
6. **Deploy.** Docker: `frontend` (build → Nginx static), `backend` (Flask), `postgres`, `redis`, `celery`.
   (Pending: files not yet written.)
