import { describe, expect, it } from 'vitest'
import { findMenuItem, menuFor, MENU } from './menu'
import { can, hasModule } from '@/auth/permissions'
import { makeUser } from '@/test/helpers'

const ids = (u: ReturnType<typeof makeUser> | null) => menuFor(u).flatMap((g) => g.items.map((i) => i.id))

describe('permissions', () => {
  it('denies anonymous and missing permissions, allows exact and wildcard', () => {
    expect(can(null, 'fees.view')).toBe(false)
    expect(can(makeUser({ permissions: [] }), 'fees.view')).toBe(false)
    expect(can(makeUser({ permissions: ['fees.view'] }), 'fees.view')).toBe(true)
    expect(can(makeUser({ permissions: ['fees.*'] }), 'fees.collect')).toBe(true)
    expect(can(makeUser({ permissions: ['fees.*'] }), 'accounts.view')).toBe(false)
    expect(can(makeUser(), undefined)).toBe(true)
  })
  it('checks module entitlement', () => {
    expect(hasModule(makeUser({ modules: ['fees'] }), 'library')).toBe(false)
    expect(hasModule(makeUser({ modules: ['fees'] }), 'fees')).toBe(true)
  })
})

describe('menuFor', () => {
  it('returns nothing for anonymous', () => expect(menuFor(null)).toEqual([]))
  it('always includes dashboard for a signed-in user', () => expect(ids(makeUser({ permissions: [] }))).toContain('dashboard'))
  it('hides platform items from institution admin even with the permission', () => {
    expect(ids(makeUser({ permissions: ['institutions.view'] }))).not.toContain('institutions')
  })
  it('shows platform items to state admin with permission', () => {
    expect(ids(makeUser({ role: 'state_admin', permissions: ['institutions.view'] }))).toContain('institutions')
  })
  it('hides module items when the tenant lacks the module', () => {
    const u = makeUser({ permissions: ['fees.view'], modules: [] })
    expect(ids(u)).not.toContain('fees')
    expect(ids({ ...u, modules: ['fees'] })).toContain('fees')
  })
  it('student cannot see admin items despite holding the permission string', () => {
    expect(ids(makeUser({ role: 'student', permissions: ['users.view', 'settings.manage', 'permissions.manage'] }))).not.toEqual(expect.arrayContaining(['users']))
  })
  it('drops empty groups', () => {
    const groups = menuFor(makeUser({ role: 'parent', permissions: [] }))
    expect(groups.every((g) => g.items.length > 0)).toBe(true)
    expect(groups.map((g) => g.id)).toEqual(['main'])
  })
  it('has no duplicate ids or routes in the registry', () => {
    const flat = MENU.flatMap((g) => g.items)
    expect(new Set(flat.map((i) => i.id)).size).toBe(flat.length)
    expect(new Set(flat.map((i) => i.to)).size).toBe(flat.length)
  })
  it('resolves a menu item from a nested path', () => expect(findMenuItem('/fees/collect')?.id).toBe('fees'))
})
