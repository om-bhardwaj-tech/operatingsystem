/**
 * Role registry. `id` values are the contract with the Flask backend (/auth/me -> user.role).
 * If the backend uses different slugs, map them in ONE place: src/auth/roleAdapter.ts.
 */
export const ROLE_IDS = [
  'state_admin',
  'institution_admin',
  'principal',
  'hod',
  'faculty',
  'student',
  'parent',
  'accountant',
  'branch_admin',
  'librarian',
  'hr_manager',
  'transport_manager',
  'hostel_warden',
] as const

export type RoleId = (typeof ROLE_IDS)[number]

export interface RoleDef {
  id: RoleId
  label: string
  /** Where the user lands after login. */
  home: string
  /** Scope the backend must enforce for this role; the UI only labels it. */
  scope: 'state' | 'institution' | 'branch' | 'department' | 'self' | 'children'
}

export const ROLES: Record<RoleId, RoleDef> = {
  state_admin:       { id: 'state_admin',       label: 'State Admin',       home: '/dashboard', scope: 'state' },
  institution_admin: { id: 'institution_admin', label: 'Institution Admin', home: '/dashboard', scope: 'institution' },
  principal:         { id: 'principal',         label: 'Principal',         home: '/dashboard', scope: 'institution' },
  hod:               { id: 'hod',               label: 'Head of Department', home: '/dashboard', scope: 'department' },
  faculty:           { id: 'faculty',           label: 'Faculty',           home: '/dashboard', scope: 'self' },
  student:           { id: 'student',           label: 'Student',           home: '/dashboard', scope: 'self' },
  parent:            { id: 'parent',            label: 'Parent',            home: '/dashboard', scope: 'children' },
  accountant:        { id: 'accountant',        label: 'Accountant',        home: '/dashboard', scope: 'institution' },
  branch_admin:      { id: 'branch_admin',      label: 'Branch Admin',      home: '/dashboard', scope: 'branch' },
  librarian:         { id: 'librarian',         label: 'Librarian',         home: '/dashboard', scope: 'institution' },
  hr_manager:        { id: 'hr_manager',        label: 'HR Manager',        home: '/dashboard', scope: 'institution' },
  transport_manager: { id: 'transport_manager', label: 'Transport Manager', home: '/dashboard', scope: 'institution' },
  hostel_warden:     { id: 'hostel_warden',     label: 'Hostel Warden',     home: '/dashboard', scope: 'institution' },
}

export const isRoleId = (v: unknown): v is RoleId => typeof v === 'string' && (ROLE_IDS as readonly string[]).includes(v)
