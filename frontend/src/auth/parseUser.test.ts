import { describe, expect, it } from 'vitest'
import { parseUser } from './AuthContext'
import { makeUser } from '@/test/helpers'

describe('parseUser', () => {
  it('accepts a valid payload, bare or wrapped in {user}', () => {
    expect(parseUser(makeUser()).role).toBe('institution_admin')
    expect(parseUser({ user: makeUser() }).id).toBe('u1')
  })
  it('rejects unknown roles and malformed payloads', () => {
    expect(() => parseUser({ ...makeUser(), role: 'superuser' })).toThrow()
    expect(() => parseUser({ ...makeUser(), permissions: 'all' })).toThrow()
    expect(() => parseUser({ ...makeUser(), tenant: undefined })).toThrow()
    expect(() => parseUser(null)).toThrow()
  })
})
