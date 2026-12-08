import type { SessionUser } from '@/auth/types'
export const makeUser = (over: Partial<SessionUser> = {}): SessionUser => ({
  id: 'u1', name: 'Test User', email: 't@example.com', role: 'institution_admin',
  permissions: ['students.view', 'fees.view', 'users.view', 'permissions.manage', 'settings.manage', 'academics.view'],
  modules: ['fees', 'attendance'], tenant: { id: 't1', name: 'GP Test' }, branch: null, ...over,
})
export function mockFetch(handler: (url: URL, init: RequestInit) => { status?: number; body?: unknown }) {
  const spy = vi.fn(async (input: URL | string, init: RequestInit = {}) => {
    const r = handler(new URL(String(input), 'http://localhost'), init)
    const status = r.status ?? 200
    return new Response(r.body === undefined ? null : JSON.stringify(r.body), { status, headers: { 'content-type': 'application/json' } })
  })
  vi.stubGlobal('fetch', spy)
  return spy
}
