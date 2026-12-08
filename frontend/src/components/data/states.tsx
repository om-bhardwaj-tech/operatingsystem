import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/api/client'

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center gap-2 py-10 text-center">
      <Inbox className="size-8 text-muted-foreground" aria-hidden />
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {action}
    </div>
  )
}

/** Explains the real cause: missing endpoint is reported as such, never hidden behind fake data. */
export function ErrorState({ error, onRetry }: { error: ApiError; onRetry?: () => void }) {
  const notWired = error.status === 404 || error.status === 501
  const title = error.status === 403 ? 'Access denied' : notWired ? 'This data source is not available yet' : 'Could not load data'
  const detail = error.status === 403 ? 'Your role does not have permission to view this.'
    : notWired ? 'The backend endpoint for this section has not been implemented or connected yet.' : error.message
  return (
    <div role="alert" className="flex flex-col items-center gap-2 py-10 text-center">
      <AlertTriangle className="size-8 text-warning" aria-hidden />
      <p className="font-medium">{title}</p>
      <p className="max-w-md text-sm text-muted-foreground">{detail}</p>
      {onRetry && error.status !== 403 && <Button variant="outline" size="sm" onClick={onRetry}><RefreshCw /> Retry</Button>}
    </div>
  )
}
