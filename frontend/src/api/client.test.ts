import { afterEach, describe, expect, it, vi } from 'vitest'
import { api, ApiError, setUnauthorizedHandler } from './client'
import { mockFetch } from '@/test/helpers'

afterEach(() => { vi.unstubAllGlobals(); setUnauthorizedHandler(null); document.cookie = 'csrf_token=; Max-Age=0' })

describe('api client', () => {
  it('sends credentials and no CSRF header on GET', async () => {
    const f = mockFetch(() => ({ body: { ok: 1 } }))
    document.cookie = 'csrf_token=abc'
    await api('/x')
    const init = f.mock.calls[0][1] as RequestInit
    expect(init.credentials).toBe('include')
    expect((init.headers as Record<string, string>)['X-CSRF-Token']).toBeUndefined()
  })
  it('adds CSRF and idempotency headers on writes', async () => {
    const f = mockFetch(() => ({ status: 200, body: {} }))
    document.cookie = 'csrf_token=abc%20def'
    await api('/pay', { method: 'POST', body: { a: 1 }, idempotencyKey: 'k1' })
    const h = (f.mock.calls[0][1] as RequestInit).headers as Record<string, string>
    expect(h['X-CSRF-Token']).toBe('abc def')
    expect(h['Idempotency-Key']).toBe('k1')
    expect(h['Content-Type']).toBe('application/json')
  })
  it('maps the error envelope to ApiError', async () => {
    mockFetch(() => ({ status: 422, body: { error: { code: 'validation', message: 'Bad amount', details: { field: 'amount' } } } }))
    await expect(api('/x', { method: 'POST', body: {} })).rejects.toMatchObject({ status: 422, code: 'validation', message: 'Bad amount' })
  })
  it('calls the unauthorized handler on 401', async () => {
    const h = vi.fn(); setUnauthorizedHandler(h)
    mockFetch(() => ({ status: 401, body: { error: { message: 'no' } } }))
    await expect(api('/x')).rejects.toBeInstanceOf(ApiError)
    expect(h).toHaveBeenCalledOnce()
  })
  it('reports network failure clearly', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('fail') }))
    await expect(api('/x')).rejects.toMatchObject({ status: 0, code: 'network_error' })
  })
})
