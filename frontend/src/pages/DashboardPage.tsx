import { RefreshCw } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ErrorState } from '@/components/data/states'
import { useApi } from '@/api/useApi'
import { useAuth } from '@/auth/AuthContext'
import { ROLES } from '@/config/roles'
import { ChartCard, StatCard, TableCard } from '@/features/dashboard/widgets'
import type { DashboardPayload } from '@/features/dashboard/types'

const SUBTITLE: Record<string, string> = {
  state: 'Statewide overview across all institutions',
  institution: 'Overview of your institution',
  branch: 'Overview of your branch',
  department: 'Overview of your department',
  self: 'Your personal overview',
  children: "Your children's overview",
}

/** One renderer for every role: the backend decides which widgets/data each role receives. */
export function DashboardPage() {
  const { user } = useAuth()
  const { data, error, loading, reload } = useApi<DashboardPayload>('/dashboard')
  if (!user) return null
  const role = ROLES[user.role]
  return (
    <>
      <PageHeader title={`${role.label} Dashboard`} description={SUBTITLE[role.scope]}
        actions={<Button variant="outline" onClick={reload} disabled={loading}><RefreshCw className={loading ? 'animate-spin' : ''} /> Refresh</Button>} />
      {loading && !data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-28" />)}</div>
      )}
      {error && <ErrorState error={error} onRetry={reload} />}
      {data && (
        <div className="flex flex-col gap-6">
          {data.cards.length > 0 && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{data.cards.map((c, i) => <StatCard key={c.key} card={c} index={i} />)}</div>}
          {data.charts.length > 0 && <div className="grid gap-4 lg:grid-cols-2">{data.charts.map((c) => <ChartCard key={c.id} chart={c} />)}</div>}
          {data.tables.length > 0 && <div className="grid gap-4 xl:grid-cols-2">{data.tables.map((t) => <TableCard key={t.id} table={t} />)}</div>}
          <p className="text-xs text-muted-foreground">Data as of {new Date(data.asOf).toLocaleString()}</p>
        </div>
      )}
    </>
  )
}
