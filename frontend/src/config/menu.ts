import type { LucideIcon } from 'lucide-react'
import {
  BookOpen, Building2, CalendarCheck, ClipboardList, CreditCard, GraduationCap, LayoutDashboard,
  Library, MessageSquare, Settings, ShieldCheck, Users, Wallet, BarChart3, Bus, BedDouble, Briefcase,
} from 'lucide-react'
import type { RoleId } from './roles'
import { can, hasModule } from '@/auth/permissions'
import type { SessionUser } from '@/auth/types'

export interface MenuItem {
  id: string
  label: string
  to: string
  icon?: LucideIcon
  /** Permission the user must hold (also enforced by the API). */
  permission?: string
  /** Tenant module entitlement required. */
  module?: string
  /** Roles that get this item. Omit = any role passing permission/module checks. */
  roles?: RoleId[]
  /** 'pending' = backend/API not wired yet; shown disabled-with-explanation, never faked. */
  status: 'live' | 'pending'
  children?: MenuItem[]
}

export interface MenuGroup { id: string; label: string; items: MenuItem[] }

const ADMIN: RoleId[] = ['state_admin', 'institution_admin', 'principal', 'branch_admin']
const STAFF: RoleId[] = [...ADMIN, 'hod', 'faculty']

/** The ONE place the sidebar is defined. Never hardcode menu entries in components. */
export const MENU: MenuGroup[] = [
  {
    id: 'main', label: 'Main',
    items: [{ id: 'dashboard', label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, status: 'live' }],
  },
  {
    id: 'platform', label: 'Platform',
    items: [
      { id: 'institutions', label: 'Institutions', to: '/institutions', icon: Building2, permission: 'institutions.view', roles: ['state_admin'], status: 'pending' },
      { id: 'state-reports', label: 'State Reports', to: '/state-reports', icon: BarChart3, permission: 'reports.view', roles: ['state_admin'], status: 'pending' },
    ],
  },
  {
    id: 'academics', label: 'Academics',
    items: [
      { id: 'students', label: 'Students', to: '/students', icon: GraduationCap, permission: 'students.view', roles: STAFF, status: 'pending' },
      { id: 'academics', label: 'Academics', to: '/academics', icon: BookOpen, permission: 'academics.view', roles: [...STAFF, 'student'], status: 'pending' },
      { id: 'attendance', label: 'Attendance', to: '/attendance', icon: CalendarCheck, permission: 'attendance.view', module: 'attendance', roles: [...STAFF, 'student', 'parent'], status: 'pending' },
      { id: 'exams', label: 'Examinations', to: '/exams', icon: ClipboardList, permission: 'exams.view', module: 'exams', roles: [...STAFF, 'student', 'parent'], status: 'pending' },
    ],
  },
  {
    id: 'finance', label: 'Finance',
    items: [
      { id: 'fees', label: 'Fees', to: '/fees', icon: CreditCard, permission: 'fees.view', module: 'fees', roles: [...ADMIN, 'accountant', 'student', 'parent'], status: 'pending' },
      { id: 'accounts', label: 'Accounts', to: '/accounts', icon: Wallet, permission: 'accounts.view', module: 'accounts', roles: [...ADMIN, 'accountant'], status: 'pending' },
    ],
  },
  {
    id: 'people', label: 'People & Operations',
    items: [
      { id: 'staff', label: 'Staff & HR', to: '/staff', icon: Briefcase, permission: 'hr.view', module: 'hr', roles: [...ADMIN, 'hr_manager'], status: 'pending' },
      { id: 'library', label: 'Library', to: '/library', icon: Library, permission: 'library.view', module: 'library', roles: [...ADMIN, 'librarian', 'student'], status: 'pending' },
      { id: 'transport', label: 'Transport', to: '/transport', icon: Bus, permission: 'transport.view', module: 'transport', roles: [...ADMIN, 'transport_manager'], status: 'pending' },
      { id: 'hostel', label: 'Hostel', to: '/hostel', icon: BedDouble, permission: 'hostel.view', module: 'hostel', roles: [...ADMIN, 'hostel_warden'], status: 'pending' },
      { id: 'communicate', label: 'Communicate', to: '/communicate', icon: MessageSquare, permission: 'communicate.view', module: 'communicate', status: 'pending' },
    ],
  },
  {
    id: 'admin', label: 'Administration',
    items: [
      { id: 'users', label: 'Users', to: '/users', icon: Users, permission: 'users.view', roles: ADMIN, status: 'pending' },
      { id: 'roles', label: 'Roles & Permissions', to: '/roles', icon: ShieldCheck, permission: 'permissions.manage', roles: ['state_admin', 'institution_admin'], status: 'pending' },
      { id: 'settings', label: 'Settings', to: '/settings', icon: Settings, permission: 'settings.manage', roles: ['state_admin', 'institution_admin'], status: 'pending' },
    ],
  },
]

function allowed(item: MenuItem, user: SessionUser): boolean {
  if (item.roles && !item.roles.includes(user.role)) return false
  return can(user, item.permission) && hasModule(user, item.module)
}

/** Pure function: menu for a user. Empty groups are dropped, children filtered recursively. */
export function menuFor(user: SessionUser | null, menu: MenuGroup[] = MENU): MenuGroup[] {
  if (!user) return []
  const filter = (items: MenuItem[]): MenuItem[] =>
    items.filter((i) => allowed(i, user)).map((i) => (i.children ? { ...i, children: filter(i.children) } : i))
  return menu.map((g) => ({ ...g, items: filter(g.items) })).filter((g) => g.items.length > 0)
}

export function findMenuItem(pathname: string, menu: MenuGroup[] = MENU): MenuItem | undefined {
  for (const g of menu) for (const i of g.items) {
    if (pathname === i.to || pathname.startsWith(i.to + '/')) return i
  }
  return undefined
}
