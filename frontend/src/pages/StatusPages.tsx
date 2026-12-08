import { Link, useLocation } from 'react-router-dom'
import { Clock, ShieldX, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/layout/PageHeader'
import { findMenuItem } from '@/config/menu'

const Center = ({ children }: { children: React.ReactNode }) => <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">{children}</div>

export const ForbiddenPage = () => (
  <Center><ShieldX className="size-10 text-destructive" /><h1 className="text-xl font-semibold">Access denied</h1>
    <p className="text-sm text-muted-foreground">Your role does not have permission to open this page.</p><Button asChild><Link to="/dashboard">Back to dashboard</Link></Button></Center>
)
export const NotFoundPage = () => (
  <Center><Compass className="size-10 text-muted-foreground" /><h1 className="text-xl font-semibold">Page not found</h1><Button asChild><Link to="/dashboard">Back to dashboard</Link></Button></Center>
)
/** Honest placeholder: tells the user the module is not implemented instead of showing a fake screen. */
export function PendingModulePage() {
  const { pathname } = useLocation()
  const item = findMenuItem(pathname)
  return (
    <><PageHeader title={item?.label ?? 'Module'} />
      <Center><Clock className="size-10 text-warning" /><h2 className="text-lg font-semibold">Not available yet</h2>
        <p className="text-sm text-muted-foreground">This module's backend API is not connected yet, so there is nothing real to show. It is tracked in IMPLEMENTATION_TRACKER.md.</p></Center></>
  )
}
