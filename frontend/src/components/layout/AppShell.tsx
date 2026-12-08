import { LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Sidebar } from './Sidebar'
import { ThemeSwitcher } from './ThemeSwitcher'
import { useAuth } from '@/auth/AuthContext'
import { ROLES } from '@/config/roles'

export function AppShell() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  if (!user) return null
  return (
    <div className="flex min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-card focus:p-2">Skip to content</a>
      <div className="hidden lg:block"><div className="sticky top-0 h-screen"><Sidebar /></div></div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button className="absolute inset-0 bg-black/50" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="relative h-full w-64 bg-sidebar"><Sidebar onNavigate={() => setOpen(false)} />
            <Button variant="ghost" size="icon" className="absolute right-2 top-2" aria-label="Close menu" onClick={() => setOpen(false)}><X /></Button></div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></Button>
          <div className="flex-1" />
          <ThemeSwitcher />
          <div className="hidden text-right leading-tight sm:block"><p className="text-sm font-medium">{user.name}</p><p className="text-[11px] text-muted-foreground">{ROLES[user.role].label}</p></div>
          <Button variant="outline" size="sm" onClick={() => void logout()}><LogOut /> Sign out</Button>
        </header>
        <main id="main" className="flex-1 p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  )
}
