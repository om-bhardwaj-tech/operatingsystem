# National EduOS — Frontend

React 19 + TypeScript + Vite + Tailwind v4. Talks to the Flask REST API (`/api/v1`).

```
npm install
cp .env.example .env     # optional
npm run dev              # proxies /api to VITE_API_PROXY_TARGET (default http://localhost:5000)
npm test && npm run typecheck && npm run build
```
Structure: `src/config` (roles + central menu), `src/auth`, `src/api`, `src/theme`, `src/components`, `src/features`, `src/pages`.
See `../docs/api-contract.md` and `../IMPLEMENTATION_TRACKER.md`.
