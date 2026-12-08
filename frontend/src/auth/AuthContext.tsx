import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, ApiError, setUnauthorizedHandler } from '@/api/client'
import { isRoleId } from '@/config/roles'
import type { SessionUser } from './types'

type Status = 'loading' | 'authenticated' | 'anonymous'
interface AuthState {
  status: Status
  user: SessionUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

/** Reject malformed payloads instead of trusting them: an unknown role must never get a menu. */
export function parseUser(raw: unknown): SessionUser {
  const u = (raw as { user?: unknown })?.user ?? raw
  const r = u as Partial<SessionUser> | null
  if (!r || typeof r.id !== 'string' || !isRoleId(r.role) || !Array.isArray(r.permissions) || !Array.isArray(r.modules) || !r.tenant) {
    throw new ApiError(500, 'Server returned an invalid session payload', 'bad_session')
  }
  return r as SessionUser
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading')
  const [user, setUser] = useState<SessionUser | null>(null)

  useEffect(() => {
    setUnauthorizedHandler(() => { setUser(null); setStatus('anonymous') })
    const ctrl = new AbortController()
    api<unknown>('/auth/me', { signal: ctrl.signal })
      .then((d) => { setUser(parseUser(d)); setStatus('authenticated') })
      .catch((e) => { if ((e as Error).name !== 'AbortError') { setUser(null); setStatus('anonymous') } })
    return () => { ctrl.abort(); setUnauthorizedHandler(null) }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    await api('/auth/login', { method: 'POST', body: { email, password } })
    const me = await api<unknown>('/auth/me')
    setUser(parseUser(me)); setStatus('authenticated')
  }, [])

  const logout = useCallback(async () => {
    try { await api('/auth/logout', { method: 'POST' }) } finally { setUser(null); setStatus('anonymous') }
  }, [])

  const value = useMemo(() => ({ status, user, login, logout }), [status, user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
