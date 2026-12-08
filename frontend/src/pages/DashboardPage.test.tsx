import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DashboardPage } from './DashboardPage'
import { AuthProvider } from '@/auth/AuthContext'
import { ThemeProvider } from '@/theme/ThemeProvider'
import { makeUser, mockFetch } from '@/test/helpers'

afterEach(() => vi.unstubAllGlobals())

function ui() {
  return render(<ThemeProvider><AuthProvider><DashboardPage /></AuthProvider></ThemeProvider>)
}
const payload = { role: 'institution_admin', asOf: '2026-12-08T00:00:00Z',
  cards: [{ key: 'students', label: 'Total Students', value: 1234 }], charts: [],
  tables: [{ id: 't', title: 'Recent Receipts', columns: [{ key: 'name', label: 'Name' }], rows: [{ name: 'Asha' }] }] }

describe('DashboardPage', () => {
  it('renders only what the API returns', async () => {
    mockFetch((u) => u.pathname.endsWith('/auth/me') ? { body: makeUser() } : { body: payload })
    ui()
    expect(await screen.findByText('Total Students')).toBeInTheDocument()
    expect(screen.getByText('1,234')).toBeInTheDocument()
    expect(screen.getByText('Asha')).toBeInTheDocument()
  })
  it('explains a missing endpoint instead of faking data', async () => {
    mockFetch((u) => u.pathname.endsWith('/auth/me') ? { body: makeUser() } : { status: 404, body: { error: { message: 'nf' } } })
    ui()
    expect(await screen.findByText('This data source is not available yet')).toBeInTheDocument()
  })
  it('shows access denied on 403', async () => {
    mockFetch((u) => u.pathname.endsWith('/auth/me') ? { body: makeUser() } : { status: 403, body: { error: { message: 'no' } } })
    ui()
    await waitFor(() => expect(screen.getByText('Access denied')).toBeInTheDocument())
  })
})
