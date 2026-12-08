import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { useMemo } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ColumnDef } from '@tanstack/react-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable } from '@/components/data/DataTable'
import { EmptyState } from '@/components/data/states'
import type { ChartData, StatCardData, TableData } from './types'

export function StatCard({ card, index }: { card: StatCardData; index: number }) {
  const d = card.deltaPct
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04, duration: 0.25 }}>
      <Card>
        <CardHeader><CardTitle className="text-muted-foreground">{card.label}</CardTitle></CardHeader>
        <CardContent>
          <p className="text-3xl font-semibold tabular-nums">{typeof card.value === 'number' ? card.value.toLocaleString('en-IN') : card.value}{card.unit && <span className="ml-1 text-base font-normal text-muted-foreground">{card.unit}</span>}</p>
          {typeof d === 'number' && (
            <p className={`mt-1 inline-flex items-center gap-1 text-xs ${d >= 0 ? 'text-success' : 'text-destructive'}`}>
              {d >= 0 ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}{Math.abs(d).toFixed(1)}% vs previous period
            </p>
          )}
          {card.hint && <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function ChartCard({ chart }: { chart: ChartData }) {
  const axis = { stroke: 'var(--muted-foreground)', fontSize: 11, tickLine: false, axisLine: false } as const
  const common = { data: chart.data, margin: { top: 8, right: 8, left: -12, bottom: 0 } }
  const body = chart.type === 'bar' ? (
    <BarChart {...common}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip /><Bar dataKey="value" fill="var(--chart-1)" radius={[6, 6, 0, 0]} /></BarChart>
  ) : chart.type === 'line' ? (
    <LineChart {...common}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip /><Line dataKey="value" stroke="var(--chart-1)" strokeWidth={2} dot={false} /></LineChart>
  ) : (
    <AreaChart {...common}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip /><Area dataKey="value" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.15} strokeWidth={2} /></AreaChart>
  )
  return (
    <Card>
      <CardHeader><CardTitle>{chart.title}{chart.unit ? ` (${chart.unit})` : ''}</CardTitle></CardHeader>
      <CardContent>
        {chart.data.length === 0 ? <EmptyState title="No data for this period" /> : (
          <div className="h-64" role="img" aria-label={`${chart.title} chart`}><ResponsiveContainer width="100%" height="100%">{body}</ResponsiveContainer></div>
        )}
      </CardContent>
    </Card>
  )
}

type Row = Record<string, string | number | null>
export function TableCard({ table }: { table: TableData }) {
  const columns = useMemo<ColumnDef<Row>[]>(() => table.columns.map((c) => ({ accessorKey: c.key, header: c.label, cell: (i) => String(i.getValue() ?? '—') })), [table.columns])
  return (
    <Card>
      <CardHeader><CardTitle>{table.title}</CardTitle></CardHeader>
      <CardContent><DataTable columns={columns} data={table.rows} emptyTitle="Nothing to show yet" /></CardContent>
    </Card>
  )
}
