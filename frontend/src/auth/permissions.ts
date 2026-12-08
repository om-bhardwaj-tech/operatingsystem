import type { SessionUser } from './types'

/** Supports exact match and "module.*" wildcards. UI gating only: the API enforces the real rule. */
export function can(user: SessionUser | null, permission?: string): boolean {
  if (!permission) return true
  if (!user) return false
  if (user.permissions.includes(permission)) return true
  const [module] = permission.split('.')
  return user.permissions.includes(`${module}.*`)
}

export function hasModule(user: SessionUser | null, module?: string): boolean {
  if (!module) return true
  return !!user && user.modules.includes(module)
}
