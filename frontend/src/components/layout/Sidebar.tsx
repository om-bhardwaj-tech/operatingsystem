import { Clock, GraduationCap } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { menuFor } from '@/config/menu'
import { useAuth } from '@/auth/AuthContext'
import { cn } from '@/lib/utils'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user } = useAuth()
  const groups = menuFor(user)
  return (
    <nav aria-label="Primary" className="flex h-full w-64 flex-col gap-4 overflow-y-auto border-r bg-sidebar p-4 text-sidebar-foreground">
      <div className="flex items-center gap-2 px-2 py-1">
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap className="size-5" /></span>
        <div className="leading-tight"><p className="text-sm font-semibold">National EduOS</p><p className="text-[11px] text-muted-foreground">{user?.tenant.name}</p></div>
      </div>
      {groups.map((g) => (
        <div key={g.id}>
          <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{g.label}</p>
          <ul className="flex flex-col gap-0.5">
            {g.items.map((i) => {
              const Icon = i.icon
              return (
                <li key={i.id}>
                  <NavLink to={i.to} onClick={onNavigate}
                    className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent', isActive && 'bg-accent font-medium text-accent-foreground')}>
                    {Icon && <Icon className="size-4" aria-hidden />}
                    <span className="flex-1">{i.label}</span>
                    {i.status === 'pending' && <Badge tone="warning" title="Backend not connected yet"><Clock className="mr-1 size-3" />Soon</Badge>}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
