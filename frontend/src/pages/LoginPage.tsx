import { GraduationCap, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/auth/AuthContext'
import { ApiError } from '@/api/client'

export function LoginPage() {
  const { status, login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const from = (loc.state as { from?: string } | null)?.from ?? '/dashboard'

  if (status === 'authenticated') return <Navigate to={from} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return // prevent duplicate submissions
    setBusy(true); setErr(null)
    try { await login(email.trim(), password); nav(from, { replace: true }) }
    catch (x) { setErr(x instanceof ApiError ? (x.status === 401 ? 'Invalid email or password.' : x.message) : 'Sign-in failed.') }
    finally { setBusy(false) }
  }

  return (
    <div className="grid min-h-screen place-items-center p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm" noValidate>
        <div className="mb-6 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap /></span>
          <div><h1 className="text-lg font-semibold">National EduOS</h1><p className="text-sm text-muted-foreground">Sign in to continue</p></div></div>
        <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
        <Input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="mb-4" />
        <label className="mb-1 block text-sm font-medium" htmlFor="password">Password</label>
        <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mb-4" />
        {err && <p role="alert" className="mb-4 text-sm text-destructive">{err}</p>}
        <Button type="submit" className="w-full" disabled={busy || !email || !password}>{busy && <Loader2 className="animate-spin" />} Sign in</Button>
      </form>
    </div>
  )
}
