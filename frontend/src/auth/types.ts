import type { RoleId } from '@/config/roles'

/** Shape expected from GET /api/v1/auth/me. See docs/api-contract.md. */
export interface SessionUser {
  id: string
  name: string
  email: string
  role: RoleId
  /** Explicit permission strings, e.g. "fees.collect". Backend is the source of truth. */
  permissions: string[]
  /** Licensed/enabled modules for this tenant, e.g. "fees", "library". */
  modules: string[]
  tenant: { id: string; name: string }
  branch?: { id: string; name: string } | null
}
