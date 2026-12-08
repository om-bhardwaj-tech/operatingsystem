# Frontend ↔ Flask API contract (v1, PROPOSED)

The React app in `frontend/` talks to the existing Flask backend over REST. These are the shapes the
frontend currently expects. **None of these endpoints has been verified against the real Flask code yet**
(the backend was not available during the first frontend slice). Adapt the Flask side, or change
`frontend/src/api` and `frontend/src/auth`, after the backend audit.

Base path: `/api/v1` (same origin via Nginx; Vite proxies `/api` in dev).

## Auth (cookie session)
| Call | Request | Response |
|---|---|---|
| `POST /auth/login` | `{email, password}` | 204/200, sets HttpOnly session cookie + readable `csrf_token` cookie |
| `GET /auth/me` | – | `SessionUser` (below); 401 if anonymous |
| `POST /auth/logout` | – | 204 |

```ts
SessionUser = { id, name, email, role: RoleId, permissions: string[], modules: string[],
                tenant: {id, name}, branch?: {id, name} | null }
```
`role` ∈ state_admin, institution_admin, principal, hod, faculty, student, parent, accountant,
branch_admin, librarian, hr_manager, transport_manager, hostel_warden. If Flask uses other slugs, map them
in one place (a role adapter) rather than in components.

## Conventions
- State-changing requests send `X-CSRF-Token` (double-submit from the `csrf_token` cookie).
- Money/retryable writes send `Idempotency-Key`.
- Errors: `{ "error": { "code": string, "message": string, "details"?: any } }` with proper HTTP status
  (401 unauthenticated, 403 forbidden, 404 unknown, 422 validation).
- Tenant and branch come from the session, **never** from client-supplied ids; the API must re-check on every call.
- Permissions are explicit strings (`module.action`, `module.*` wildcard). UI gating is cosmetic; the API enforces.

## Dashboard
`GET /dashboard` → role-specific payload computed from the DB:
```ts
{ role, asOf: ISO8601,
  cards:  [{key,label,value,unit?,deltaPct?,hint?}],
  charts: [{id,title,type:'line'|'area'|'bar',unit?,data:[{label,value}]}],
  tables: [{id,title,columns:[{key,label}],rows:[{...}]}] }
```
