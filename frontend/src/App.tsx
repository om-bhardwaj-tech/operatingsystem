import { Loader2 } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { AuthProvider, useAuth } from '@/auth/AuthContext'
import { can, hasModule } from '@/auth/permissions'
import { MENU, type MenuItem } from '@/config/menu'
import { LoginPage } from '@/pages/LoginPage'
import { ForbiddenPage, NotFoundPage, PendingModulePage } from '@/pages/StatusPages'
import { ThemeProvider } from '@/theme/ThemeProvider'

function RequireAuth() {
  const { status } = useAuth()
  const loc = useLocation()
  if (status === 'loading') return <div className="grid min-h-screen place-items-center"><Loader2 className="size-6 animate-spin text-muted-foreground" aria-label="Loading" /></div>
  if (status === 'anonymous') return <Navigate to="/login" replace state={{ from: loc.pathname }} />
  return <Outlet />
}

/** Route-level guard from the same registry as the sidebar. Hiding links alone is not security; the API still enforces. */
function Guard({ item }: { item: MenuItem }) {
  const { user } = useAuth()
  const ok = !!user && (!item.roles || item.roles.includes(user.role)) && can(user, item.permission) && hasModule(user, item.module)
  return ok ? <PendingModulePage /> : <ForbiddenPage />
}

// Dashboard pulls in the charting library: load it on demand to keep the first paint small.
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))

const pendingItems = MENU.flatMap((g) => g.items).filter((i) => i.status === 'pending')

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<RequireAuth />}>
              <Route element={<AppShell />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Suspense fallback={<Loader2 className="size-5 animate-spin text-muted-foreground" aria-label="Loading" />}><DashboardPage /></Suspense>} />
                {pendingItems.map((i) => <Route key={i.id} path={`${i.to}/*`} element={<Guard item={i} />} />)}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
